import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '../layout/TopBar';

interface Props {
  onBack: () => void;
}

const faqs = [
  {
    q: 'Как отследить заказ?',
    a: 'После оформления заказа вы получите трек-номер на почту и в SMS. Отследить можно в разделе «Мои заказы».',
  },
  {
    q: 'Как вернуть товар?',
    a: 'Возврат возможен в течение 14 дней с момента получения. Товар должен быть в оригинальной упаковке с бирками.',
  },
  {
    q: 'Сколько стоит доставка?',
    a: 'Доставка бесплатная при заказе от 5 000\u20BD. В остальных случаях стоимость — 350\u20BD.',
  },
  {
    q: 'Как использовать промокод?',
    a: 'Введите промокод на этапе оформления заказа в поле «Промокод» и нажмите «Применить».',
  },
];

export default function SupportPage({ onBack }: Props) {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title="Поддержка" onBack={onBack} />
      <div className="flex-1 overflow-y-auto scrollbar-hide px-4 py-4 space-y-2">
        {faqs.map((faq, i) => (
          <div key={i} className="bg-card rounded-card overflow-hidden shadow-card">
            <button
              onClick={() => setOpenIdx(openIdx === i ? null : i)}
              className="w-full flex items-center justify-between px-4 py-3.5 bg-transparent border-none cursor-pointer text-left"
            >
              <span className="text-sm font-medium text-text-primary">{faq.q}</span>
              <motion.svg
                animate={{ rotate: openIdx === i ? 180 : 0 }}
                transition={{ duration: 0.2 }}
                viewBox="0 0 24 24"
                className="w-4 h-4 text-text-secondary flex-shrink-0 ml-2"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="6 9 12 15 18 9" />
              </motion.svg>
            </button>
            <AnimatePresence>
              {openIdx === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.25 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-3 text-sm text-text-secondary leading-relaxed">
                    {faq.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        <button className="w-full h-12 bg-accent text-white rounded-button text-sm font-semibold cursor-pointer border-none mt-4">
          Написать в чат
        </button>
      </div>
    </div>
  );
}
