/* ===== Domain types ===== */

export interface Category {
  categoryId: string;
  title: string;
  subtitle: string;
  image: string;
}

export interface ProductSize {
  label: string;
  available: boolean;
}

export interface ColorVariant {
  name: string;
  image: string;
  productId: number;
  active: boolean;
}

export interface Product {
  id: number;
  category: string;
  title: string;
  subtitle: string;
  price: number;
  oldPrice: number | null;
  discount: string | null;
  image: string;
}

export interface CartItem {
  id: number;
  title: string;
  meta: string;
  price: number;
  qty: number;
  image: string;
  size: string;
  color: string;
}

export interface Review {
  name: string;
  avatar: string;
  date: string;
  rating: number;
  text: string;
}

/* ===== Navigation ===== */

export type Tab = 'catalog' | 'favorites' | 'cart' | 'profile';

export type OverlayScreen =
  | { type: 'product'; productId: number }
  | { type: 'reviews'; productId: number }
  | { type: 'checkout' }
  | { type: 'orders' }
  | { type: 'bonuses' }
  | { type: 'address' }
  | { type: 'support' };

export interface Filters {
  materials: string[];
  sizes: string[];
  colors: string[];
  priceMin: number | null;
  priceMax: number | null;
}
