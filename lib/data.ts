export interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    image: string;
    category: string;
}

export const products: Product[] = [
    {
        id: "1",
        name: "Krabby Patty",
        description: "The original famous burger.",
        price: 35000,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500&auto=format&fit=crop&q=60",
        category: "Food",
    },
    {
        id: "2",
        name: "Double Krabby Patty",
        description: "Twice the patty, twice the flavor.",
        price: 45000,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?w=500&auto=format&fit=crop&q=60",
        category: "Food",
    },
    {
        id: "3",
        name: "Kelp Shake",
        description: "Refreshing green milkshake.",
        price: 15000,
        image: "https://images.unsplash.com/photo-1615478503562-ec2d8dd3e4db?w=500&auto=format&fit=crop&q=60",
        category: "Drink",
    },
    {
        id: "4",
        name: "Coral Bits",
        description: "Crunchy fried sides.",
        price: 12000,
        image: "https://images.unsplash.com/photo-1606755456206-b25206cde27e?w=500&auto=format&fit=crop&q=60",
        category: "Snack",
    },
    {
        id: "5",
        name: "Seaweed Salad",
        description: "Healthy and crunchy.",
        price: 20000,
        image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=500&auto=format&fit=crop&q=60",
        category: "Food",
    },
    {
        id: "6",
        name: "Jellyfish Jam Sandwich",
        description: "Sweet and savory.",
        price: 18000,
        image: "https://images.unsplash.com/photo-1481070414801-51fd732d98a4?w=500&auto=format&fit=crop&q=60",
        category: "Snack",
    },
];
