import prisma from "@/lib/prisma";
import { auth } from "@/auth";
import { redirect } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Plus, ArrowLeft, Pencil, Trash } from "lucide-react";
import Link from "next/link";
import { deleteProduct } from "@/lib/actions";
import { ProductFormDialog } from "@/components/product-form-dialog";

export default async function ProductsPage() {
    const session = await auth();
    if (session?.user?.role !== "ADMIN" && session?.user?.role !== "MANAGER") {
        return <div className="p-8">Unauthorized access</div>;
    }

    const products = await prisma.product.findMany({
        orderBy: { name: 'asc' }
    });

    return (
        <div className="min-h-screen bg-muted/20 p-8">
            <div className="max-w-5xl mx-auto space-y-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Button variant="outline" size="icon" asChild>
                            <Link href="/"><ArrowLeft className="h-4 w-4" /></Link>
                        </Button>
                        <h1 className="text-3xl font-bold tracking-tight">Menu Management</h1>
                    </div>
                </div>

                <div className="bg-card rounded-xl border shadow-sm p-6">
                    <div className="flex justify-end mb-4">
                        {/* We will implement this component next */}
                        <ProductFormDialog />
                    </div>

                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Image</TableHead>
                                <TableHead>Name</TableHead>
                                <TableHead>Category</TableHead>
                                <TableHead>Price</TableHead>
                                <TableHead className="text-right">Actions</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                            {products.map((product) => (
                                <TableRow key={product.id}>
                                    <TableCell>
                                        <img src={product.image || "https://placehold.co/50"} alt={product.name} className="h-10 w-10 rounded-md object-cover" />
                                    </TableCell>
                                    <TableCell className="font-medium">{product.name}</TableCell>
                                    <TableCell>{product.category}</TableCell>
                                    <TableCell>
                                        {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR" }).format(product.price)}
                                    </TableCell>
                                    <TableCell className="text-right flex justify-end gap-2">
                                        <ProductFormDialog product={product} />
                                        <form action={deleteProduct.bind(null, product.id)}>
                                            <Button variant="destructive" size="icon" type="submit">
                                                <Trash className="h-4 w-4" />
                                            </Button>
                                        </form>
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </div>
            </div>
        </div>
    );
}
