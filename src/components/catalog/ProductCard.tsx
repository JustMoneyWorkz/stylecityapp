import { motion } from 'framer-motion';
import type { Product } from '../../types';
import { formatPrice } from '../../utils';
import HeartButton from '../ui/HeartButton';

interface Props {
  product: Product;
  onClick: () => void;
}

export default function ProductCard({ product, onClick }: Props) {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="bg-card rounded-card shadow-card overflow-hidden cursor-pointer"
    >
      <div className="relative aspect-square overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        {product.discount && (
          <span className="absolute top-2 left-2 bg-discount text-white text-[11px] font-semibold px-2 py-0.5 rounded-full">
            {product.discount}
          </span>
        )}
        <HeartButton productId={product.id} />
      </div>
      <div className="p-3">
        <div className="text-sm font-medium text-text-primary truncate">
          {product.title}
        </div>
        {product.subtitle && (
          <div className="text-xs text-text-secondary mt-0.5 truncate">
            {product.subtitle}
          </div>
        )}
        <div className="flex items-center gap-2 mt-1.5">
          {product.oldPrice && (
            <span className="text-xs text-old-price line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
          <span
            className={`text-sm font-semibold ${
              product.oldPrice ? 'text-discount' : 'text-text-primary'
            }`}
          >
            {formatPrice(product.price)}
          </span>
        </div>
      </div>
    </motion.div>
  );
}
