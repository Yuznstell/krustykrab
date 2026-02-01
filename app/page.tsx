import prisma from "@/lib/prisma";
import DashboardClient from "@/components/dashboard-client";
import { auth } from "@/auth";

export const dynamic = 'force-dynamic';

export default async function Home() {
  const session = await auth();
  const products = await prisma.product.findMany({
    orderBy: { name: 'asc' }
  });

  // If DB is empty, user might notice
  return <DashboardClient initialProducts={products as any} user={session?.user} />;
}
