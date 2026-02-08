import type { Product } from '../../types';
import ProductCard from './ProductCard';

interface Props {
  products: Product[];
  onProductClick: (id: number) => void;
}

export default function ProductGrid({ products, onProductClick }: Props) {
  if (products.length === 0) {
    return (
      <div className="flex items-center justify-center py-16 text-text-secondary text-sm">
        Товары не найдены
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-3 p-4">
      {products.map((p) => (
        <ProductCard
          key={p.id}
          product={p}
          onClick={() => onProductClick(p.id)}
        />
      ))}
    </div>
  );
}
