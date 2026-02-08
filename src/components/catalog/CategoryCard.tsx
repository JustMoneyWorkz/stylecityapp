import { motion } from 'framer-motion';
import type { Category } from '../../types';

interface Props {
  category: Category;
  onClick: () => void;
}

export default function CategoryCard({ category, onClick }: Props) {
  return (
    <motion.div
      whileTap={{ scale: 0.97 }}
      onClick={onClick}
      className="flex-1 min-w-0 bg-card rounded-card shadow-card overflow-hidden cursor-pointer"
    >
      <div className="aspect-[5/3] overflow-hidden">
        <img
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover"
          loading="lazy"
        />
      </div>
      <div className="px-3 py-2">
        <div className="text-sm font-semibold text-text-primary truncate">
          {category.title}
        </div>
        <div className="text-xs text-text-secondary">{category.subtitle}</div>
      </div>
    </motion.div>
  );
}
