"use client";

import { Product } from "@/lib/data";
import { ProductCard } from "@/components/product-card";
import { CartSidebar } from "@/components/cart-sidebar";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Input } from "@/components/ui/input";
import { Search, Utensils, History as HistoryIcon, LogOut, LayoutDashboard, Settings } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { signOutAction } from "@/lib/actions";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

const categories = ["All", "Food", "Drink", "Snack"];

interface DashboardClientProps {
    initialProducts: Product[];
    user?: any; // Simpler type for now to avoid deep type issues
}

export default function DashboardClient({ initialProducts, user }: DashboardClientProps) {
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("All");

    const filteredProducts = initialProducts.filter((product) => {
        const matchesSearch = product.name.toLowerCase().includes(search.toLowerCase());
        const matchesCategory = category === "All" || product.category === category;
        return matchesSearch && matchesCategory;
    });

    const isAdminOrManager = user?.role === "ADMIN" || user?.role === "MANAGER";

    return (
        <div className="flex h-screen overflow-hidden bg-muted/20">
            {/* Main Content */}
            <div className="flex-1 flex flex-col h-full overflow-hidden">
                {/* Header */}
                <header className="h-20 border-b bg-card/50 backdrop-blur-sm flex items-center px-8 justify-between shrink-0 z-10 sticky top-0">
                    <div className="flex items-center gap-3">
                        <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                                <Button variant="ghost" className="p-0 hover:bg-transparent -ml-2">
                                    <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20 text-primary-foreground mr-3">
                                        <Utensils className="h-6 w-6" />
                                    </div>
                                    <div className="text-left">
                                        <h1 className="font-extrabold text-2xl tracking-tight text-foreground">Krusty Krab</h1>
                                        <p className="text-xs text-muted-foreground font-medium">Point of Sale System</p>
                                    </div>
                                </Button>
                            </DropdownMenuTrigger>
                            {isAdminOrManager && (
                                <DropdownMenuContent align="start" className="w-56">
                                    <DropdownMenuLabel>Admin Controls</DropdownMenuLabel>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin/dashboard" className="cursor-pointer">
                                            <LayoutDashboard className="mr-2 h-4 w-4" /> Financial Dashboard
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin/products" className="cursor-pointer">
                                            <Settings className="mr-2 h-4 w-4" /> Manage Menu
                                        </Link>
                                    </DropdownMenuItem>
                                    <DropdownMenuItem asChild>
                                        <Link href="/admin/history" className="cursor-pointer">
                                            <HistoryIcon className="mr-2 h-4 w-4" /> Transaction History
                                        </Link>
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            )}
                        </DropdownMenu>
                    </div>

                    <div className="flex items-center gap-4">
                        <div className="relative w-64 group hidden md:block">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                            <Input
                                placeholder="Search..."
                                className="pl-10 h-11 bg-background border-muted-foreground/10 focus:border-primary/50 transition-all rounded-xl"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                            />
                        </div>
                        <Button variant="ghost" size="icon" onClick={() => signOutAction()} title="Logout">
                            <LogOut className="h-5 w-5 text-muted-foreground hover:text-destructive" />
                        </Button>
                    </div>
                </header>

                {/* Categories & Filter Bar */}
                <div className="px-8 py-6 pb-2 flex gap-3 overflow-x-auto shrink-0 scrollbar-hide">
                    {categories.map(cat => (
                        <Button
                            key={cat}
                            variant={category === cat ? "default" : "outline"}
                            onClick={() => setCategory(cat)}
                            className={`rounded-full px-6 transition-all ${category === cat ? "shadow-md shadow-primary/25" : "border-transparent bg-card hover:bg-card/80"}`}
                        >
                            {cat}
                        </Button>
                    ))}
                </div>

                {/* Product Grid */}
                <ScrollArea className="flex-1 px-8 pb-4">
                    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 2xl:grid-cols-5 gap-6 pb-32 pt-4">
                        {filteredProducts.map(product => (
                            <ProductCard key={product.id} product={product} />
                        ))}
                        {filteredProducts.length === 0 && (
                            <div className="col-span-full h-64 flex flex-col items-center justify-center text-muted-foreground opacity-50">
                                <Search className="h-12 w-12 mb-2" />
                                <p>No products found</p>
                            </div>
                        )}
                    </div>
                </ScrollArea>
            </div>

            {/* Sidebar - Fixed width */}
            <div className="w-[420px] h-full shrink-0 border-l bg-card z-20">
                <CartSidebar />
            </div>
        </div>
    );
}
