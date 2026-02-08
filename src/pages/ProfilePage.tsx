import React from 'react';
import { motion } from 'framer-motion';
import TopBar from '../components/layout/TopBar';
import { useAppStore } from '../store/appStore';
import { useTelegram } from '../hooks/useTelegram';
import type { OverlayScreen } from '../types';

const menuItems: { label: string; screen: OverlayScreen; icon: React.ReactNode }[] = [
  {
    label: 'Мои заказы',
    screen: { type: 'orders' },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
      </svg>
    ),
  },
  {
    label: 'Избранное',
    screen: { type: 'orders' },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
      </svg>
    ),
  },
  {
    label: 'Скидки и бонусы',
    screen: { type: 'bonuses' },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z" />
        <line x1="7" y1="7" x2="7.01" y2="7" />
      </svg>
    ),
  },
  {
    label: 'Адрес доставки',
    screen: { type: 'address' },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
  },
  {
    label: 'Поддержка',
    screen: { type: 'support' },
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
];

export default function ProfilePage() {
  const pushOverlay = useAppStore((s) => s.pushOverlay);
  const setActiveTab = useAppStore((s) => s.setActiveTab);
  const { isTelegram, firstName, lastName, username, photoUrl } = useTelegram();

  const displayName = isTelegram
    ? [firstName, lastName].filter(Boolean).join(' ') || 'Пользователь'
    : 'Пользователь';

  const displaySub = isTelegram && username
    ? `@${username}`
    : isTelegram
    ? 'Telegram'
    : 'Гость';

  const handleClick = (item: typeof menuItems[0]) => {
    if (item.label === 'Избранное') {
      setActiveTab('favorites');
    } else {
      pushOverlay(item.screen);
    }
  };

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Профиль" />
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Profile header with Telegram data */}
        <div className="flex items-center gap-4 px-4 py-5">
          {photoUrl ? (
            <img
              src={photoUrl}
              alt={displayName}
              className="w-16 h-16 rounded-full object-cover"
            />
          ) : (
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 flex items-center justify-center">
              <span className="text-white text-2xl font-semibold">
                {(firstName || 'U').charAt(0).toUpperCase()}
              </span>
            </div>
          )}
          <div className="min-w-0">
            <div className="text-base font-semibold text-text-primary truncate">{displayName}</div>
            <div className="text-sm text-text-secondary truncate">{displaySub}</div>
          </div>
        </div>

        {/* Menu */}
        <div className="bg-card rounded-card mx-4 overflow-hidden shadow-card">
          {menuItems.map((item, i) => (
            <motion.div
              key={item.label}
              whileTap={{ scale: 0.98, backgroundColor: 'rgba(0,0,0,0.02)' }}
              onClick={() => handleClick(item)}
              className={`flex items-center justify-between px-4 py-3.5 cursor-pointer ${
                i < menuItems.length - 1 ? 'border-b border-divider' : ''
              }`}
            >
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 text-text-secondary">{item.icon}</div>
                <span className="text-sm text-text-primary">{item.label}</span>
              </div>
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 text-text-secondary"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <polyline points="9 18 15 12 9 6" />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
