"use client";

import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger, DialogFooter as DialogFooterContent } from "@/components/ui/dialog";
import { Printer, CreditCard, Eye } from "lucide-react";

interface OrderItem {
    id: string;
    product: { name: string };
    quantity: number;
    price: number;
}

interface Order {
    id: string;
    total: number;
    status: string;
    createdAt: Date;
    snapRedirectUrl?: string | null;
    paymentToken?: string | null;
    items: OrderItem[];
    user?: { username: string } | null;
}

export function HistoryClient({ orders }: { orders: Order[] }) {

    // Add snap script logic if needed, but for redirection we use URL

    const handlePay = (snapRedirectUrl?: string | null) => {
        if (snapRedirectUrl) {
            window.open(snapRedirectUrl, '_blank');
        } else {
            alert("Payment link unavailable. Please re-order.");
        }
    };

    const handlePrint = (order: Order) => {
        // Basic print logic: Open a new window with formatted HTML and print it
        const printWindow = window.open('', '', 'width=600,height=800');
        if (!printWindow) return;

        const html = `
            <html>
            <head>
                <title>Receipt #${order.id.slice(-6)}</title>
                <style>
                    body { font-family: monospace; padding: 20px; }
                    .header { text-align: center; margin-bottom: 20px; }
                    .header h1 { margin: 0; }
                    .item { display: flex; justify-content: space-between; margin-bottom: 5px; }
                    .divider { border-top: 1px dashed #000; margin: 10px 0; }
                    .total { display: flex; justify-content: space-between; font-weight: bold; font-size: 1.2em; }
                    .footer { text-align: center; margin-top: 20px; font-size: 0.8em; }
                </style>
            </head>
            <body>
                <div class="header">
                    <h1>Krusty Krab</h1>
                    <p>Bikini Bottom</p>
                    <p>#${order.id.slice(-6).toUpperCase()}</p>
                    <p>${new Date(order.createdAt).toLocaleString()}</p>
                    ${order.user ? `<p>Cashier: ${order.user.username}</p>` : ''}
                </div>
                <div class="divider"></div>
                ${order.items.map(item => `
                    <div class="item">
                        <span>${item.quantity}x ${item.product.name}</span>
                        <span>Rp ${item.price * item.quantity}</span>
                    </div>
                `).join('')}
                <div class="divider"></div>
                <div class="total">
                    <span>TOTAL</span>
                    <span>Rp ${order.total}</span>
                </div>
                <div class="footer">
                    <p>Thank you for dining with us!</p>
                </div>
                <script>
                    window.onload = function() { window.print(); window.close(); }
                </script>
            </body>
            </html>
        `;

        printWindow.document.write(html);
        printWindow.document.close();
    };

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <div className="grid gap-4">
            {orders.map(order => (
                <Card key={order.id}>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <div className="flex flex-col">
                            <CardTitle className="text-lg font-medium">
                                Order #{order.id.slice(-6).toUpperCase()}
                            </CardTitle>
                            <span className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleString()}</span>
                            {order.user && <span className="text-xs text-muted-foreground">Officer: {order.user.username}</span>}
                        </div>
                        <Badge variant={order.status === 'PAID' ? 'default' : order.status === 'PENDING' ? 'secondary' : 'destructive'}>
                            {order.status}
                        </Badge>
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold mb-4">{formatPrice(order.total)}</div>
                        <div className="flex gap-2">
                            <Dialog>
                                <DialogTrigger asChild>
                                    <Button size="sm" variant="outline"><Eye className="h-4 w-4 mr-1" /> Details</Button>
                                </DialogTrigger>
                                <DialogContent>
                                    <DialogHeader>
                                        <DialogTitle>Order Details #{order.id.slice(-6)}</DialogTitle>
                                        <DialogDescription>
                                            Status: <span className="font-bold">{order.status}</span>
                                        </DialogDescription>
                                    </DialogHeader>
                                    <ScrollArea className="h-[300px] bg-muted/20 p-4 rounded-md">
                                        <div className="space-y-4">
                                            {order.items.map(item => (
                                                <div key={item.id} className="flex justify-between items-center border-b pb-2">
                                                    <div>
                                                        <p className="font-medium">{item.product.name}</p>
                                                        <p className="text-sm text-muted-foreground">{formatPrice(item.price)} x {item.quantity}</p>
                                                    </div>
                                                    <span className="font-bold">{formatPrice(item.price * item.quantity)}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </ScrollArea>
                                    <div className="flex justify-between items-center font-bold text-lg pt-4">
                                        <span>Total Amount</span>
                                        <span>{formatPrice(order.total)}</span>
                                    </div>
                                    <DialogFooterContent>
                                        {order.status === 'PENDING' && (
                                            <Button onClick={() => handlePay(order.snapRedirectUrl)}>
                                                <CreditCard className="h-4 w-4 mr-2" /> Pay Now
                                            </Button>
                                        )}
                                        {order.status === 'PAID' && (
                                            <Button onClick={() => handlePrint(order)}>
                                                <Printer className="h-4 w-4 mr-2" /> Print Receipt
                                            </Button>
                                        )}
                                    </DialogFooterContent>
                                </DialogContent>
                            </Dialog>

                            {order.status === 'PENDING' && (
                                <Button size="sm" onClick={() => handlePay(order.snapRedirectUrl)}>
                                    <CreditCard className="h-4 w-4 mr-1" /> Pay
                                </Button>
                            )}
                            {order.status === 'PAID' && (
                                <Button size="sm" variant="secondary" onClick={() => handlePrint(order)}>
                                    <Printer className="h-4 w-4" />
                                </Button>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
