import { NextResponse } from "next/server";
import midtransClient from "midtrans-client";
import prisma from "@/lib/prisma";
import { auth } from "@/auth";

export async function POST(request: Request) {
    try {
        const { items } = await request.json();

        // Calculate totals on server to be safe
        const subtotal = items.reduce((sum: number, item: any) => sum + (item.price * item.quantity), 0);
        const tax = Math.round(subtotal * 0.1);
        const grossAmount = subtotal + tax;

        // Get Current User (Cashier/Admin)
        const session = await auth();

        // Create Order
        const order = await prisma.order.create({
            data: {
                total: grossAmount,
                status: "PENDING",
                userId: session?.user?.id,
                items: {
                    create: items.map((item: any) => ({
                        productId: item.id,
                        quantity: item.quantity,
                        price: item.price
                    }))
                }
            }
        });

        // Snap
        console.log("Initializing Snap...");
        const snap = new midtransClient.Snap({
            isProduction: false,
            serverKey: process.env.MIDTRANS_SERVER_KEY || "",
            clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || ""
        });

        // Prepare Items for Midtrans
        const itemDetails = items.map((item: any) => ({
            id: item.id,
            price: item.price,
            quantity: item.quantity,
            name: item.name.substring(0, 50)
        }));

        if (tax > 0) {
            itemDetails.push({
                id: "TAX-10",
                price: tax,
                quantity: 1,
                name: "Tax (10%)"
            });
        }

        const parameter = {
            transaction_details: {
                order_id: order.id,
                gross_amount: grossAmount,
            },
            item_details: itemDetails,
        };

        console.log("Creating Midtrans Transaction...");
        const transaction = await snap.createTransaction(parameter);

        // Update Order with Token
        await prisma.order.update({
            where: { id: order.id },
            data: {
                paymentToken: transaction.token,
                snapRedirectUrl: transaction.redirect_url
            }
        });

        return NextResponse.json({ token: transaction.token });

    } catch (error: any) {
        console.error("API Error generating token:", error);
        return NextResponse.json({ error: error.message || "Internal Server Error" }, { status: 500 });
    }
}
