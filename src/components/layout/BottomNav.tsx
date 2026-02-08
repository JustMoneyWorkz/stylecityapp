import React from 'react';
import { motion } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import { useCartStore } from '../../store/cartStore';
import type { Tab } from '../../types';

const tabs: { id: Tab; label: string; icon: React.ReactNode }[] = [
  {
    id: 'catalog',
    label: 'Каталог',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    id: 'favorites',
    label: 'Избранное',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    id: 'cart',
    label: 'Корзина',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
        <line x1="3" y1="6" x2="21" y2="6" />
        <path d="M16 10a4 4 0 01-8 0" />
      </svg>
    ),
  },
  {
    id: 'profile',
    label: 'Профиль',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
  },
];

export default function BottomNav() {
  const activeTab = useAppStore((s) => s.activeTab);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const totalQty = useCartStore((s) => s.totalQty());

  return (
    <nav className="flex items-center justify-around bg-white border-t border-divider flex-shrink-0 px-2"
      style={{ height: 'calc(64px + env(safe-area-inset-bottom, 0px))', paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
    >
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="relative flex flex-col items-center justify-center gap-0.5 flex-1 h-full bg-transparent border-none outline-none cursor-pointer pt-1.5"
          >
            {/* Icon wrapper with relative positioning for badge */}
            <div className="relative">
              <div
                className={`w-6 h-6 transition-colors duration-200 ${
                  isActive ? 'text-accent' : 'text-text-secondary'
                }`}
              >
                {tab.icon}
              </div>
              {/* Badge — top-right of icon */}
              {tab.id === 'cart' && totalQty > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 rounded-full bg-discount text-white text-[10px] font-bold flex items-center justify-center px-1 leading-none"
                >
                  {totalQty}
                </motion.span>
              )}
            </div>
            <span
              className={`text-[10px] font-medium transition-colors duration-200 ${
                isActive ? 'text-accent' : 'text-text-secondary'
              }`}
            >
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
