import { motion } from 'framer-motion';
import { useFavoritesStore } from '../../store/favoritesStore';

interface Props {
  productId: number;
}

export default function HeartButton({ productId }: Props) {
  const isFav = useFavoritesStore((s) => s.favoriteIds.has(productId));
  const toggle = useFavoritesStore((s) => s.toggle);

  return (
    <motion.button
      whileTap={{ scale: 1.3 }}
      animate={isFav ? { scale: [1, 1.25, 1] } : { scale: 1 }}
      transition={{ duration: 0.3 }}
      onClick={(e) => {
        e.stopPropagation();
        toggle(productId);
      }}
      className="absolute top-2 right-2 w-7 h-7 flex items-center justify-center rounded-full z-20"
      style={{ backgroundColor: 'rgba(255,255,255,0.85)' }}
    >
      <svg
        viewBox="0 0 24 24"
        width={15}
        height={15}
        fill={isFav ? '#FF3B30' : 'none'}
        stroke={isFav ? '#FF3B30' : '#333'}
        strokeWidth={2}
      >
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    </motion.button>
  );
}
