import { motion } from 'framer-motion';
import TopBar from '../components/layout/TopBar';
import PaymentSelector from '../components/checkout/PaymentSelector';
import PromoInput from '../components/checkout/PromoInput';
import { useCartStore } from '../store/cartStore';
import { formatPrice } from '../utils';

interface Props {
  onBack: () => void;
}

export default function CheckoutPage({ onBack }: Props) {
  const subtotal = useCartStore((s) => s.subtotal());
  const itemsCount = useCartStore((s) => s.items.length);

  const discount = 4000;
  const delivery = subtotal >= 5000 ? 0 : 350;
  const total = subtotal - discount + delivery;

  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="Оформление" onBack={onBack} />

      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="px-4 py-4 space-y-5">
          {/* Address */}
          <div>
            <div className="text-sm font-medium text-text-primary mb-2">Адрес доставки</div>
            <input
              type="text"
              placeholder="Город, улица, дом, кв."
              className="w-full h-11 rounded-button border border-divider px-3 text-sm outline-none font-sans"
            />
          </div>

          {/* Phone */}
          <div>
            <div className="text-sm font-medium text-text-primary mb-2">Номер телефона</div>
            <input
              type="tel"
              placeholder="+7 (___) ___-__-__"
              className="w-full h-11 rounded-button border border-divider px-3 text-sm outline-none font-sans"
            />
          </div>

          {/* Payment */}
          <PaymentSelector />

          {/* Promo */}
          <PromoInput />

          {/* Order summary */}
          <div>
            <div className="text-sm font-medium text-text-primary mb-3">Заказ</div>
            <div className="bg-card rounded-card p-4 space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Товары ({itemsCount})</span>
                <span className="text-text-primary">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Скидка</span>
                <span className="text-discount">-{formatPrice(discount)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-text-secondary">Доставка</span>
                <span className="text-text-primary">
                  {delivery === 0 ? 'Бесплатно' : formatPrice(delivery)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold pt-2 border-t border-divider">
                <span>Итого</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky pay button */}
      <div className="px-4 py-3 bg-white border-t border-divider flex-shrink-0"
        style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom, 12px))' }}>
        <motion.button
          whileTap={{ scale: 0.97 }}
          className="w-full h-12 bg-accent text-white rounded-button text-sm font-semibold cursor-pointer border-none"
        >
          Оплатить {formatPrice(total)}
        </motion.button>
      </div>
    </div>
  );
}
