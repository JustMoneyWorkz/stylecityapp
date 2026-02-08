import { useRef } from 'react';
import TopBar from '../components/layout/TopBar';
import CartItemCard from '../components/cart/CartItemCard';
import CheckoutBar from '../components/cart/CheckoutBar';
import EmptyState from '../components/ui/EmptyState';
import { useCartStore } from '../store/cartStore';
import { useAppStore } from '../store/appStore';

export default function CartPage() {
  const items = useCartStore((s) => s.items);
  const pushOverlay = useAppStore((s) => s.pushOverlay);
  const scrollRef = useRef<HTMLDivElement>(null);

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Корзина" />
      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide">
        {items.length === 0 ? (
          <EmptyState
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            }
            title="Корзина пуста"
            subtitle="Добавьте товары из каталога"
          />
        ) : (
          <div>
            {items.map((item, i) => (
              <div key={item.id}>
                <CartItemCard
                  item={item}
                  onClick={() => pushOverlay({ type: 'product', productId: item.id })}
                />
                {i < items.length - 1 && <div className="border-b border-divider mx-4" />}
              </div>
            ))}
          </div>
        )}
      </div>
      <CheckoutBar scrollRef={scrollRef} />
    </div>
  );
}
