import type { Product, ProductSize, ColorVariant } from '../types';

export const products: Product[] = [
  { id: 1, category: 'kurtki', title: 'Куртка Бомбер', subtitle: 'Размер: 1-3', price: 14900, oldPrice: 17500, discount: null, image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop' },
  { id: 2, category: 'kurtki', title: 'Ветровка Классик', subtitle: 'Размер: M-XL', price: 8900, oldPrice: 11000, discount: null, image: 'https://images.unsplash.com/photo-1544923246-77307dd270cb?w=400&h=400&fit=crop' },
  { id: 3, category: 'kurtki', title: 'Пуховик Зимний', subtitle: 'Размер: L', price: 19500, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=400&h=400&fit=crop' },
  { id: 4, category: 'kurtki', title: 'Джинсовая Куртка', subtitle: 'Размер: S-L', price: 7400, oldPrice: 9200, discount: '20%', image: 'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=400&h=400&fit=crop' },
  { id: 5, category: 'rubashki', title: 'Рубашка Оксфорд', subtitle: 'Размер: M', price: 3900, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=400&h=400&fit=crop' },
  { id: 6, category: 'rubashki', title: 'Рубашка Лён', subtitle: 'Размер: S-XL', price: 4200, oldPrice: 5500, discount: null, image: 'https://images.unsplash.com/photo-1598033129183-c4f50c736c10?w=400&h=400&fit=crop' },
  { id: 7, category: 'rubashki', title: 'Рубашка Фланель', subtitle: 'Размер: L', price: 3400, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1589310243389-96a5483213a8?w=400&h=400&fit=crop' },
  { id: 8, category: 'rubashki', title: 'Рубашка Классика', subtitle: 'Размер: M-L', price: 4800, oldPrice: 6000, discount: '20%', image: 'https://images.unsplash.com/photo-1603252109303-2751441dd157?w=400&h=400&fit=crop' },
  { id: 9, category: 'futbolki', title: 'Футболка Поло', subtitle: 'Размер: L', price: 4900, oldPrice: 4600, discount: null, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400&h=400&fit=crop' },
  { id: 10, category: 'futbolki', title: 'Футболка Базовая', subtitle: '', price: 2490, oldPrice: 3500, discount: null, image: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=400&h=400&fit=crop' },
  { id: 11, category: 'futbolki', title: 'Футболка Оверсайз', subtitle: 'Размер: XL', price: 2900, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1618354691373-d851c5c3a990?w=400&h=400&fit=crop' },
  { id: 12, category: 'futbolki', title: 'Футболка Чёрная', subtitle: 'Размер: M-XXL', price: 1990, oldPrice: 2500, discount: '20%', image: 'https://images.unsplash.com/photo-1503341504253-dff4f94032fc?w=400&h=400&fit=crop' },
  { id: 13, category: 'sety', title: 'Весенний набор', subtitle: 'Best 4', price: 17500, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?w=400&h=400&fit=crop' },
  { id: 14, category: 'sety', title: 'Летний набор', subtitle: '3 вещи', price: 12900, oldPrice: 15500, discount: null, image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=400&h=400&fit=crop' },
  { id: 15, category: 'sety', title: 'Базовый набор', subtitle: '5 вещей', price: 21000, oldPrice: 25000, discount: '15%', image: 'https://images.unsplash.com/photo-1556905055-8f358a7a47b2?w=400&h=400&fit=crop' },
  { id: 16, category: 'sety', title: 'Спорт набор', subtitle: '4 вещи', price: 14500, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=400&fit=crop' },
  { id: 17, category: 'bryuki', title: 'Брюки Джоггеры', subtitle: 'Размер: 44', price: 4500, oldPrice: 6500, discount: '30%', image: 'https://images.unsplash.com/photo-1473966968600-fa801b869a1a?w=400&h=400&fit=crop' },
  { id: 18, category: 'bryuki', title: 'Брюки Классика', subtitle: 'Размер: 46', price: 5200, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?w=400&h=400&fit=crop' },
  { id: 19, category: 'bryuki', title: 'Карго Брюки', subtitle: 'Размер: M-XL', price: 5900, oldPrice: 7200, discount: null, image: 'https://images.unsplash.com/photo-1517438476312-10d79c077509?w=400&h=400&fit=crop' },
  { id: 20, category: 'bryuki', title: 'Чинос Бежевые', subtitle: 'Размер: 48', price: 4800, oldPrice: null, discount: null, image: 'https://images.unsplash.com/photo-1541099649105-f69ad21f3246?w=400&h=400&fit=crop' },
  { id: 21, category: 'krossovki', title: 'Кроссовки Баланс', subtitle: 'Размер: 43', price: 4900, oldPrice: 9000, discount: null, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop' },
  { id: 22, category: 'krossovki', title: 'Кроссовки Белые', subtitle: 'Размер: 42-45', price: 7900, oldPrice: 9900, discount: null, image: 'https://images.unsplash.com/photo-1600269452121-4f2416e55c28?w=400&h=400&fit=crop' },
  { id: 23, category: 'krossovki', title: 'Кеды Классик', subtitle: 'Размер: 40-44', price: 3900, oldPrice: 4500, discount: null, image: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?w=400&h=400&fit=crop' },
  { id: 24, category: 'krossovki', title: 'Беговые Кроссовки', subtitle: 'Размер: 41-46', price: 8500, oldPrice: 10500, discount: '20%', image: 'https://images.unsplash.com/photo-1606107557195-0e29a4b5b4aa?w=400&h=400&fit=crop' },
];

/* ===== Helpers: derived data for product detail page ===== */

const materialMap: Record<string, string> = {
  kurtki: 'Полиэстер, подкладка нейлон',
  rubashki: '100% хлопок',
  futbolki: '95% хлопок, 5% эластан',
  sety: 'Смешанные материалы',
  bryuki: '98% хлопок, 2% эластан',
  krossovki: 'Текстиль, подошва EVA',
};

export function getProductMaterial(category: string): string {
  return materialMap[category] ?? '100% хлопок';
}

export function getProductSizes(product: Product): ProductSize[] {
  const all =
    product.category === 'krossovki'
      ? ['39', '40', '41', '42', '43', '44', '45']
      : ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
  return all.map((s, i) => ({
    label: s,
    available: !((product.id + i) % 5 === 0),
  }));
}

export function getProductImages(product: Product): string[] {
  const base = product.image.split('?')[0];
  return [
    base + '?w=600&h=660&fit=crop',
    base + '?w=600&h=660&fit=crop&crop=top',
    base + '?w=600&h=660&fit=crop&crop=bottom',
    base + '?w=600&h=660&fit=crop&crop=left',
  ];
}

export function getColorVariants(product: Product): ColorVariant[] {
  return products
    .filter((x) => x.category === product.category)
    .map((x) => ({
      name: x.title.split(' ').pop() ?? '',
      image: x.image,
      productId: x.id,
      active: x.id === product.id,
    }));
}

export function getProductById(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categoryId: string): Product[] {
  return products.filter((p) => p.category === categoryId);
}
