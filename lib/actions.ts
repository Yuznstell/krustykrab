'use server';

import { signIn, signOut } from '@/auth';
import { AuthError } from 'next-auth';
import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";

export async function authenticate(
    prevState: string | undefined,
    formData: FormData,
) {
    try {
        await signIn('credentials', formData);
    } catch (error) {
        if (error instanceof AuthError) {
            switch (error.type) {
                case 'CredentialsSignin':
                    return 'Invalid credentials.';
                default:
                    return 'Something went wrong.';
            }
        }
        throw error;
    }
}

export async function signOutAction() {
    await signOut();
}

// ... rest of the product actions below

export async function deleteProduct(id: string) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN" && session?.user?.role !== "MANAGER") {
        throw new Error("Unauthorized");
    }

    try {
        await prisma.product.delete({ where: { id } });
        revalidatePath("/");
        revalidatePath("/admin/products");
    } catch (error) {
        throw new Error("Failed to delete product");
    }
}

export async function createProduct(formData: FormData) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN" && session?.user?.role !== "MANAGER") {
        throw new Error("Unauthorized");
    }

    const name = formData.get("name") as string;
    const price = Number(formData.get("price"));
    const category = formData.get("category") as string;
    const description = formData.get("description") as string;
    const image = formData.get("image") as string;

    await prisma.product.create({
        data: { name, price, category, description, image }
    });
    revalidatePath("/");
    revalidatePath("/admin/products");
}

export async function updateProduct(id: string, formData: FormData) {
    const session = await auth();
    if (session?.user?.role !== "ADMIN" && session?.user?.role !== "MANAGER") {
        throw new Error("Unauthorized");
    }

    const name = formData.get("name") as string;
    const price = Number(formData.get("price"));
    const category = formData.get("category") as string;
    const description = formData.get("description") as string;
    const image = formData.get("image") as string;

    await prisma.product.update({
        where: { id },
        data: { name, price, category, description, image }
    });
    revalidatePath("/");
    revalidatePath("/admin/products");
}

