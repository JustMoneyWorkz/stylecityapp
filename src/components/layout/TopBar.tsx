import { ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Props {
  title: string;
  onBack?: () => void;
  right?: ReactNode;
  /** Search overlay state (controlled by parent) */
  searchOpen?: boolean;
  searchQuery?: string;
  onSearchChange?: (q: string) => void;
  onSearchClose?: () => void;
  onSearchOpen?: () => void;
  /** When true, renders search + filter icons in right slot */
  showSearch?: boolean;
  onFilterOpen?: () => void;
}

export default function TopBar({
  title,
  onBack,
  right,
  searchOpen,
  searchQuery,
  onSearchChange,
  onSearchClose,
  onSearchOpen,
  showSearch,
  onFilterOpen,
}: Props) {
  return (
    <div className="relative flex items-center justify-between h-14 px-4 bg-bg flex-shrink-0 z-10">
      {/* Normal bar content */}
      <div className="flex items-center gap-2 min-w-0">
        {onBack && (
          <button
            onClick={onBack}
            className="w-7 h-7 flex items-center justify-center border-none bg-transparent p-0 text-text-primary cursor-pointer flex-shrink-0"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
        )}
        <span className="text-xl font-semibold text-text-primary truncate">{title}</span>
      </div>

      {/* Right side: custom content or search/filter icons */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {right}
        {showSearch && (
          <>
            <button
              onClick={onSearchOpen}
              className="w-5 h-5 bg-transparent border-none cursor-pointer p-0 text-text-primary"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </button>
            {onFilterOpen && (
              <button
                onClick={onFilterOpen}
                className="w-5 h-5 bg-transparent border-none cursor-pointer p-0 text-text-primary"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="4" y1="21" x2="4" y2="14" />
                  <line x1="4" y1="10" x2="4" y2="3" />
                  <line x1="12" y1="21" x2="12" y2="12" />
                  <line x1="12" y1="8" x2="12" y2="3" />
                  <line x1="20" y1="21" x2="20" y2="16" />
                  <line x1="20" y1="12" x2="20" y2="3" />
                  <line x1="1" y1="14" x2="7" y2="14" />
                  <line x1="9" y1="8" x2="15" y2="8" />
                  <line x1="17" y1="16" x2="23" y2="16" />
                </svg>
              </button>
            )}
          </>
        )}
      </div>

      {/* Search overlay — slides right-to-left over the title */}
      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ clipPath: 'inset(0 0 0 100%)' }}
            animate={{ clipPath: 'inset(0 0 0 0%)' }}
            exit={{ clipPath: 'inset(0 0 0 100%)' }}
            transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
            className="absolute inset-0 flex items-center gap-2 px-4 bg-bg z-20"
          >
            {onBack && (
              <button
                onClick={() => { onSearchClose?.(); }}
                className="w-7 h-7 flex items-center justify-center border-none bg-transparent p-0 text-text-primary cursor-pointer flex-shrink-0"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 18 9 12 15 6" />
                </svg>
              </button>
            )}
            <div className="flex-1 flex items-center bg-white rounded-xl h-9 px-3 gap-2">
              <svg viewBox="0 0 24 24" className="w-4 h-4 text-text-secondary flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
              <input
                autoFocus
                type="text"
                value={searchQuery ?? ''}
                onChange={(e) => onSearchChange?.(e.target.value)}
                placeholder="Поиск товаров..."
                className="flex-1 bg-transparent border-none outline-none text-sm font-sans text-text-primary placeholder:text-text-secondary/60"
              />
              {(searchQuery ?? '').length > 0 && (
                <button
                  onClick={() => onSearchChange?.('')}
                  className="text-text-secondary bg-transparent border-none cursor-pointer text-base p-0 leading-none"
                >
                  &times;
                </button>
              )}
            </div>
            <button
              onClick={onSearchClose}
              className="text-sm text-text-secondary bg-transparent border-none cursor-pointer flex-shrink-0"
            >
              Отмена
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
