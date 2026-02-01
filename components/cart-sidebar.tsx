"use client";

import { useCart } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Minus, Plus, Trash2, ShoppingCart, CreditCard } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";
import axios from "axios";

declare global {
    interface Window {
        snap: any;
    }
}

export function CartSidebar() {
    const { items, removeItem, updateQuantity, total, clearCart } = useCart();
    const [isLoading, setIsLoading] = useState(false);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    const calculateTotal = () => {
        const subtotal = total();
        const tax = subtotal * 0.1;
        return { subtotal, tax, final: subtotal + tax };
    };

    const handleCheckout = async () => {
        setIsLoading(true);
        try {
            const { final } = calculateTotal();
            // Create order in DB and get Snap Token
            const response = await axios.post("/api/payment/token", {
                items,
                total: final,
            });

            const { token } = response.data;

            // Trigger Snap Popup
            if (window.snap) {
                window.snap.pay(token, {
                    onSuccess: function (result: any) {
                        console.log(result);
                        alert("Payment success!");
                        clearCart();
                    },
                    onPending: function (result: any) {
                        console.log(result);
                        alert("Waiting for payment!");
                        clearCart();
                    },
                    onError: function (result: any) {
                        console.log(result);
                        alert("Payment failed!");
                    },
                    onClose: function () {
                        console.log('Customer closed the popup without finishing the payment');
                    }
                });
            } else {
                alert("Snap.js not loaded!");
            }
        } catch (error: any) {
            console.error("Payment Error:", error);
            const errorMessage = error.response?.data?.error || error.message || "Checkout failed";
            alert(`Payment Failed: ${errorMessage}`);
        } finally {
            setIsLoading(false);
        }
    };

    if (items.length === 0) {
        return (
            <div className="h-full flex flex-col items-center justify-center p-8 text-center text-muted-foreground bg-card border-l">
                <div className="h-20 w-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
                    <ShoppingCart className="h-8 w-8 opacity-40" />
                </div>
                <h3 className="font-semibold text-lg text-foreground mb-1">No items yet</h3>
                <p className="text-sm">Select products from the menu to start an order.</p>
            </div>
        )
    }

    const { subtotal, tax, final } = calculateTotal();

    return (
        <div className="flex flex-col h-full bg-card border-l shadow-xl shadow-black/5 z-20">
            <div className="p-6 border-b bg-card">
                <h2 className="font-bold text-2xl flex items-center gap-2">
                    Current Order
                    <span className="text-xs font-semibold text-primary-foreground bg-primary px-2 py-0.5 rounded-full">
                        {items.length}
                    </span>
                </h2>
            </div>
            <ScrollArea className="flex-1 p-6">
                <div className="space-y-6">
                    {items.map((item) => (
                        <div key={item.id} className="flex gap-4 animate-in fade-in slide-in-from-right-4 duration-300">
                            <div
                                className="h-16 w-16 bg-muted rounded-md bg-cover bg-center shrink-0 border"
                                style={{ backgroundImage: `url(${item.image})` }}
                            />
                            <div className="flex-1 min-w-0">
                                <h4 className="font-medium truncate text-sm">{item.name}</h4>
                                <p className="text-primary font-bold text-sm">{formatPrice(item.price)}</p>
                                <div className="flex items-center gap-3 mt-2">
                                    <Button
                                        variant="outline" size="icon" className="h-7 w-7 rounded-full border-muted-foreground/20"
                                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                                    >
                                        <Minus className="h-3 w-3" />
                                    </Button>
                                    <span className="text-sm font-medium w-4 text-center tabular-nums">{item.quantity}</span>
                                    <Button
                                        variant="outline" size="icon" className="h-7 w-7 rounded-full border-muted-foreground/20"
                                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                                    >
                                        <Plus className="h-3 w-3" />
                                    </Button>
                                    <div className="flex-1" />
                                    <Button
                                        variant="ghost" size="icon" className="h-7 w-7 text-muted-foreground hover:text-destructive hover:bg-destructive/10 -mr-2"
                                        onClick={() => removeItem(item.id)}
                                    >
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>
            <div className="p-6 border-t bg-muted/30">
                <div className="space-y-3 mb-6">
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium">{formatPrice(subtotal)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Tax (10%)</span>
                        <span className="font-medium">{formatPrice(tax)}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between font-bold text-xl items-end">
                        <span>Total</span>
                        <span className="text-primary">{formatPrice(final)}</span>
                    </div>
                </div>
                <Button className="w-full text-lg h-14 font-bold rounded-xl shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all" onClick={handleCheckout} disabled={isLoading}>
                    <CreditCard className="mr-2 h-5 w-5" />
                    {isLoading ? "Processing..." : "Charge"}
                </Button>
            </div>
        </div>
    );
}
