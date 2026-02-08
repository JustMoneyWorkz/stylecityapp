import { create } from 'zustand';
import type { CartItem } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'qty'>) => void;
  removeItem: (id: number) => void;
  changeQty: (id: number, delta: number) => void;
  isInCart: (productId: number) => boolean;
  totalQty: () => number;
  subtotal: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [
    {
      id: 17,
      title: 'Брюки Джоггеры',
      meta: 'Цвет: Коричневый\nРазмер: L',
      price: 4500,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop',
      size: 'L',
      color: 'Коричневый',
    },
    {
      id: 21,
      title: 'Кроссовки Баланс',
      meta: 'Размер: 44',
      price: 7900,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop',
      size: '44',
      color: '',
    },
  ],

  addItem: (item) =>
    set((state) => {
      if (state.items.some((i) => i.id === item.id)) return state;
      return { items: [...state.items, { ...item, qty: 1 }] };
    }),

  removeItem: (id) =>
    set((state) => ({
      items: state.items.filter((i) => i.id !== id),
    })),

  changeQty: (id, delta) =>
    set((state) => ({
      items: state.items.map((i) =>
        i.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i,
      ),
    })),

  isInCart: (productId) => get().items.some((i) => i.id === productId),

  totalQty: () => get().items.reduce((s, i) => s + i.qty, 0),

  subtotal: () => get().items.reduce((s, i) => s + i.price * i.qty, 0),
}));
