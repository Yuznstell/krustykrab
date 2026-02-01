import { PrismaClient } from '@prisma/client'
import { config } from 'dotenv'
import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'
import { hash } from 'bcryptjs'

// Load env vars
config()

const connectionString = `${process.env.DATABASE_URL}`
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)
const prisma = new PrismaClient({ adapter })

const products = [
    {
        name: "Krabby Patty",
        description: "The original famous burger.",
        price: 35000,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
        category: "Food",
    },
    {
        name: "Double Krabby Patty",
        description: "Twice the patty, twice the flavor.",
        price: 45000,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60",
        category: "Food",
    },
    {
        name: "Kelp Shake",
        description: "Refreshing green milkshake.",
        price: 15000,
        image: "https://images.unsplash.com/photo-1615478503562-ec2d8dd3e4db?w=500&auto=format&fit=crop&q=60",
        category: "Drink",
    },
    {
        name: "Coral Bits",
        description: "Crunchy fried sides.",
        price: 12000,
        image: "https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=500&auto=format&fit=crop&q=60",
        category: "Snack",
    },
    {
        name: "Seaweed Salad",
        description: "Healthy and crunchy.",
        price: 20000,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60",
        category: "Food",
    },
    {
        name: "Jellyfish Jam Sandwich",
        description: "Sweet and savory.",
        price: 18000,
        image: "https://images.unsplash.com/photo-1481070414801-51fd732d98a4?w=500&auto=format&fit=crop&q=60",
        category: "Snack",
    },
]

async function main() {
    console.log('Start seeding ...')

    // Upsert products to avoid duplicates
    for (const p of products) {
        // Basic check to see if product exists by name to avoid spamming duplicates in dev
        const existing = await prisma.product.findFirst({ where: { name: p.name } })
        if (!existing) {
            await prisma.product.create({ data: p })
            console.log(`Created product: ${p.name}`)
        }
    }

    // Create Default Admin
    const hashedPassword = await hash("admin123", 10);

    const admin = await prisma.user.upsert({
        where: { username: "admin" },
        update: {},
        create: {
            username: "admin",
            password: hashedPassword,
            role: "ADMIN"
        }
    });
    console.log(`User ensured: ${admin.username} (${admin.role})`)

    // Create Default Manager
    const managerPassword = await hash("manager123", 10);
    const manager = await prisma.user.upsert({
        where: { username: "manager" },
        update: {},
        create: { username: "manager", password: managerPassword, role: "MANAGER" }
    });
    console.log(`User ensured: ${manager.username} (${manager.role})`)

    // Create Default Cashier
    const cashierPassword = await hash("cashier123", 10);
    const cashier = await prisma.user.upsert({
        where: { username: "cashier" },
        update: {},
        create: { username: "cashier", password: cashierPassword, role: "CASHIER" }
    });
    console.log(`User ensured: ${cashier.username} (${cashier.role})`)

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
