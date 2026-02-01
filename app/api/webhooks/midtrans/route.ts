import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import midtransClient from "midtrans-client";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const snap = new midtransClient.Snap({
            isProduction: false,
            serverKey: process.env.MIDTRANS_SERVER_KEY || "",
            clientKey: process.env.NEXT_PUBLIC_MIDTRANS_CLIENT_KEY || ""
        });

        const statusResponse = await snap.transaction.notification(body);
        const orderId = statusResponse.order_id;
        const transactionStatus = statusResponse.transaction_status;
        const fraudStatus = statusResponse.fraud_status;

        console.log(`Transaction notification received. Order ID: ${orderId}. Transaction Status: ${transactionStatus}. Fraud Status: ${fraudStatus}`);

        let orderStatus = "PENDING";

        if (transactionStatus == 'capture') {
            if (fraudStatus == 'challenge') {
                orderStatus = 'PENDING';
            } else if (fraudStatus == 'accept') {
                orderStatus = 'PAID';
            }
        } else if (transactionStatus == 'settlement') {
            orderStatus = 'PAID';
        } else if (transactionStatus == 'cancel' || transactionStatus == 'deny') {
            orderStatus = 'CANCELED';
        } else if (transactionStatus == 'expire') {
            orderStatus = "EXPIRED";
        } else if (transactionStatus == 'pending') {
            orderStatus = 'PENDING';
        }

        // Update DB
        // Fix: Use 'as any' or match Enum strictly.
        await prisma.order.update({
            where: { id: orderId },
            data: { status: orderStatus as any }
        });

        return NextResponse.json({ status: "OK" });

    } catch (error: any) {
        console.error("Webhook Error:", error);
        return NextResponse.json({ status: "Error", message: error.message }, { status: 500 });
    }
}
