import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

// ... imports
import { HistoryClient } from "@/components/history-client";

export const dynamic = 'force-dynamic';

export default async function HistoryPage() {
    const session = await auth();
    // Allow Admin, Manager, Cashier to view history
    if (!session?.user) {
        redirect("/login");
    }

    const orders = await prisma.order.findMany({
        orderBy: { createdAt: 'desc' },
        include: {
            items: { include: { product: true } },
            user: { select: { username: true } }
        },
        take: 50
    });

    return (
        <div className="min-h-screen bg-muted/20 p-8">
            <div className="max-w-4xl mx-auto space-y-6">
                <div className="flex items-center gap-4">
                    <Button variant="outline" size="icon" asChild>
                        <Link href="/"><ArrowLeft className="h-4 w-4" /></Link>
                    </Button>
                    <h1 className="text-3xl font-bold tracking-tight">Order History</h1>
                </div>

                <HistoryClient orders={orders as any} />
            </div>
        </div>
    );
}
