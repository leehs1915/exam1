import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { CartItem, MenuItem } from '../types';

interface CartStore {
  items: CartItem[];
  add: (menuItem: MenuItem) => void;
  remove: (menuItemId: number) => void;
  updateQty: (menuItemId: number, quantity: number) => void;
  clear: () => void;
  total: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      add: (menuItem) => {
        set((state) => {
          const existing = state.items.find((i) => i.menuItem.id === menuItem.id);
          if (existing) {
            return {
              items: state.items.map((i) =>
                i.menuItem.id === menuItem.id ? { ...i, quantity: i.quantity + 1 } : i
              ),
            };
          }
          return { items: [...state.items, { menuItem, quantity: 1 }] };
        });
      },

      remove: (menuItemId) =>
        set((state) => ({ items: state.items.filter((i) => i.menuItem.id !== menuItemId) })),

      updateQty: (menuItemId, quantity) => {
        if (quantity <= 0) {
          get().remove(menuItemId);
          return;
        }
        set((state) => ({
          items: state.items.map((i) =>
            i.menuItem.id === menuItemId ? { ...i, quantity } : i
          ),
        }));
      },

      clear: () => set({ items: [] }),

      total: () => get().items.reduce((sum, i) => sum + i.menuItem.price * i.quantity, 0),
    }),
    { name: 'daechubread-cart' }
  )
);
