import { create } from "zustand";

export type CartItem = {
  id: string;
  name: string;
  price: number;
  image?: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  add: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  remove: (id: string) => void;
  update: (id: string, quantity: number) => void;
  clear: () => void;
  total: () => number;
};

export const useCart = create<CartState>((set, get) => ({
  items: [],
  add: (item, quantity = 1) =>
    set((state) => {
      const existing = state.items.find((i) => i.id === item.id);
      if (existing) {
        return {
          items: state.items.map((i) => (i.id === item.id ? { ...i, quantity: i.quantity + quantity } : i)),
        };
      }
      return { items: [...state.items, { ...item, quantity }] };
    }),
  remove: (id) => set((state) => ({ items: state.items.filter((i) => i.id !== id) })),
  update: (id, quantity) =>
    set((state) => ({ items: state.items.map((i) => (i.id === id ? { ...i, quantity } : i)) })),
  clear: () => set({ items: [] }),
  total: () => get().items.reduce((a, i) => a + i.price * i.quantity, 0),
}));
