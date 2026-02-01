"use client";

import { Product } from "@/lib/data";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { useCart } from "@/lib/store";
import { Plus } from "lucide-react";

export function ProductCard({ product }: { product: Product }) {
    const addItem = useCart((state) => state.addItem);

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat("id-ID", {
            style: "currency",
            currency: "IDR",
            minimumFractionDigits: 0,
        }).format(price);
    };

    return (
        <Card className="overflow-hidden border-none shadow-sm hover:shadow-md transition-all group">
            <div className="relative aspect-[4/3] w-full bg-muted">
                <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />
            </div>
            <CardContent className="p-4">
                <h3 className="font-semibold text-lg text-foreground">{product.name}</h3>
                <p className="text-muted-foreground text-sm line-clamp-2 mt-1">
                    {product.description}
                </p>
            </CardContent>
            <CardFooter className="p-4 pt-0 flex items-center justify-between">
                <span className="font-bold text-primary text-xl">
                    {formatPrice(product.price)}
                </span>
                <Button
                    size="icon"
                    onClick={() => addItem(product)}
                    className="rounded-full h-10 w-10 shadow-md hover:shadow-primary/20"
                >
                    <Plus className="h-5 w-5" />
                </Button>
            </CardFooter>
        </Card>
    );
}
