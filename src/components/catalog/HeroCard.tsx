import { motion } from 'framer-motion';
import type { Category } from '../../types';

interface Props {
  category: Category;
  onClick: () => void;
}

export default function HeroCard({ category, onClick }: Props) {
  return (
    <motion.div
      whileTap={{ scale: 0.98 }}
      onClick={onClick}
      className="bg-card rounded-card shadow-card overflow-hidden cursor-pointer"
    >
      <div className="aspect-[2/1] overflow-hidden">
        <img
          src={category.image}
          alt={category.title}
          className="w-full h-full object-cover"
        />
      </div>
      <div className="px-4 py-2.5">
        <div className="text-base font-bold text-text-primary">{category.title}</div>
        <div className="text-xs text-text-secondary">{category.subtitle}</div>
      </div>
    </motion.div>
  );
}
