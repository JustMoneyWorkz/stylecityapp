import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCartStore } from '../../store/cartStore';
import { useAppStore } from '../../store/appStore';
import { formatPrice } from '../../utils';

interface Props {
  scrollRef: React.RefObject<HTMLDivElement | null>;
}

export default function CheckoutBar({ scrollRef }: Props) {
  const items = useCartStore((s) => s.items);
  const subtotal = useCartStore((s) => s.subtotal());
  const pushOverlay = useAppStore((s) => s.pushOverlay);
  const [expanded, setExpanded] = useState(false);
  const [autoExpanded, setAutoExpanded] = useState(false);

  const discount = 4000;
  const delivery = subtotal >= 5000 ? 0 : 350;
  const total = subtotal - discount + delivery;

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const { scrollTop, scrollHeight, clientHeight } = scrollRef.current;
    const pct = scrollTop / (scrollHeight - clientHeight);
    if (pct > 0.3) {
      setAutoExpanded(true);
    } else {
      setAutoExpanded(false);
    }
  }, [scrollRef]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', handleScroll);
    return () => el.removeEventListener('scroll', handleScroll);
  }, [scrollRef, handleScroll]);

  const isExpanded = expanded || autoExpanded;

  if (items.length === 0) return null;

  return (
    <div className="bg-white border-t border-divider flex-shrink-0"
      style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}>
      {/* Toggle handle */}
      <button
        onClick={() => setExpanded((p) => !p)}
        className="w-full flex justify-center py-1.5 bg-transparent border-none cursor-pointer"
      >
        <motion.div
          animate={{ rotate: isExpanded ? 180 : 0 }}
          transition={{ duration: 0.2 }}
        >
          <svg viewBox="0 0 24 24" className="w-5 h-5 text-text-secondary" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6 9 12 15 18 9" />
          </svg>
        </motion.div>
      </button>

      {/* Summary section */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-2 space-y-1.5">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Товары</span>
                <span className="text-text-primary">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Скидка</span>
                <span className="text-discount">-{formatPrice(discount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Доставка</span>
                <span className="text-text-primary">{delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}</span>
              </div>
              <div className="flex justify-between text-sm font-semibold pt-1 border-t border-divider">
                <span>Итого</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Checkout button */}
      <div className="px-4 pb-3 pt-1">
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => pushOverlay({ type: 'checkout' })}
          className="w-full h-12 bg-accent text-white rounded-button text-sm font-semibold cursor-pointer border-none"
        >
          Оформить заказ
        </motion.button>
      </div>
    </div>
  );
}
