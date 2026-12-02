import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product } from '../../shared/types/catalog';
import type { CartItem } from './types';

export type CartState = {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: string) => void;
  setQuantity: (productId: string, quantity: number) => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],

      addItem: (product, quantity) =>
        set((state) => {
          if (product.stock === 0) {
            return state;
          }

          const existing = state.items.find((item) => item.productId === product.id);

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: Math.min(quantity + item.quantity, product.stock) }
                  : item,
              ),
            };
          }
          const newItem: CartItem = {
            productId: product.id,
            slug: product.slug,
            name: product.name,
            image: product.image,
            unit: product.unit,
            price: product.price,
            stock: product.stock,
            quantity: Math.min(quantity, product.stock),
          };

          return { items: [...state.items, newItem] };
        }),

      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        })),

      setQuantity: (productId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, quantity: Math.min(quantity, item.stock) }
              : item,
          ),
        })),
    }),
    {
      name: 'shopflow-cart',
      version: 1,
      partialize: (state) => ({ items: state.items }),
    },
  ),
);

export function selectCount(state: CartState) {
  return state.items.reduce((sum, item) => sum + item.quantity, 0);
}

export function selectTotal(state: CartState) {
  return state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
}
