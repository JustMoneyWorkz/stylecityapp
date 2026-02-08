import { motion } from 'framer-motion';

interface Props {
  inCart: boolean;
  onBuy: () => void;
  onAddToCart: () => void;
}

export default function ActionBar({ inCart, onBuy, onAddToCart }: Props) {
  return (
    <div className="flex gap-3 px-4 py-3 bg-white border-t border-divider flex-shrink-0"
      style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom, 12px))' }}>
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onBuy}
        className="flex-1 h-12 bg-accent text-white rounded-button text-sm font-semibold cursor-pointer border-none"
      >
        Купить
      </motion.button>
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={onAddToCart}
        disabled={inCart}
        className={`flex-1 h-12 rounded-button text-sm font-semibold border-none flex items-center justify-center gap-2 ${
          inCart
            ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
            : 'bg-card text-accent border border-divider cursor-pointer'
        }`}
      >
        {inCart && (
          <svg
            viewBox="0 0 24 24"
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
        {inCart ? 'В корзине' : 'В корзину'}
      </motion.button>
    </div>
  );
}
