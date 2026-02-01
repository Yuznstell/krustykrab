import { create } from 'zustand';
import { Product } from './data';

export interface CartItem extends Product {
    quantity: number;
}

interface CartState {
    items: CartItem[];
    addItem: (product: Product) => void;
    removeItem: (productId: string) => void;
    updateQuantity: (productId: string, quantity: number) => void;
    clearCart: () => void;
    total: () => number;
}

export const useCart = create<CartState>((set, get) => ({
    items: [],
    addItem: (product) =>
        set((state) => {
            const existing = state.items.find((item) => item.id === product.id);
            if (existing) {
                return {
                    items: state.items.map((item) =>
                        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                    ),
                };
            }
            return { items: [...state.items, { ...product, quantity: 1 }] };
        }),
    removeItem: (id) =>
        set((state) => ({ items: state.items.filter((item) => item.id !== id) })),
    updateQuantity: (id, quantity) =>
        set((state) => ({
            items: state.items
                .map((item) => (item.id === id ? { ...item, quantity } : item))
                .filter((item) => item.quantity > 0),
        })),
    clearCart: () => set({ items: [] }),
    total: () => get().items.reduce((sum, item) => sum + item.price * item.quantity, 0),
}));
