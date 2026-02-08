import { motion } from 'framer-motion';
import type { CartItem } from '../../types';
import { formatPrice } from '../../utils';
import { useCartStore } from '../../store/cartStore';

interface Props {
  item: CartItem;
  onClick: () => void;
}

export default function CartItemCard({ item, onClick }: Props) {
  const changeQty = useCartStore((s) => s.changeQty);

  return (
    <motion.div
      whileTap={{ scale: 0.99 }}
      onClick={onClick}
      className="flex gap-3 p-3 cursor-pointer"
    >
      <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
        <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
      </div>
      <div className="flex-1 min-w-0 flex flex-col justify-between">
        <div>
          <div className="text-sm font-medium text-text-primary truncate">{item.title}</div>
          <div className="text-xs text-text-secondary mt-0.5 whitespace-pre-line">{item.meta}</div>
        </div>
        <div className="flex items-center justify-between mt-1">
          <div className="text-sm font-semibold text-text-primary">{formatPrice(item.price)}</div>
          <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button
              onClick={() => changeQty(item.id, -1)}
              className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-base border-none cursor-pointer text-text-primary"
            >
              &minus;
            </button>
            <span className="text-sm font-medium w-5 text-center">{item.qty}</span>
            <button
              onClick={() => changeQty(item.id, 1)}
              className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-base border-none cursor-pointer text-text-primary"
            >
              +
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
