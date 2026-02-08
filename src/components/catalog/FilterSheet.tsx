import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAppStore } from '../../store/appStore';
import type { Filters } from '../../types';

const allMaterials = ['Хлопок', 'Полиэстер', 'Лён', 'Нейлон', 'Эластан'];
const allSizes = ['XS', 'S', 'M', 'L', 'XL', 'XXL', '39', '40', '41', '42', '43', '44', '45'];
const allColors = [
  { name: 'Чёрный', hex: '#111' },
  { name: 'Белый', hex: '#f5f5f5' },
  { name: 'Синий', hex: '#2563eb' },
  { name: 'Красный', hex: '#ef4444' },
  { name: 'Бежевый', hex: '#d4a574' },
  { name: 'Серый', hex: '#9ca3af' },
];

export default function FilterSheet() {
  const filterOpen = useAppStore((s) => s.filterOpen);
  const setFilterOpen = useAppStore((s) => s.setFilterOpen);
  const currentFilters = useAppStore((s) => s.filters);
  const setFilters = useAppStore((s) => s.setFilters);
  const resetFilters = useAppStore((s) => s.resetFilters);

  const [local, setLocal] = useState<Filters>(currentFilters);

  const toggleMaterial = (m: string) => {
    setLocal((prev) => ({
      ...prev,
      materials: prev.materials.includes(m)
        ? prev.materials.filter((x) => x !== m)
        : [...prev.materials, m],
    }));
  };

  const toggleSize = (s: string) => {
    setLocal((prev) => ({
      ...prev,
      sizes: prev.sizes.includes(s)
        ? prev.sizes.filter((x) => x !== s)
        : [...prev.sizes, s],
    }));
  };

  const toggleColor = (c: string) => {
    setLocal((prev) => ({
      ...prev,
      colors: prev.colors.includes(c)
        ? prev.colors.filter((x) => x !== c)
        : [...prev.colors, c],
    }));
  };

  const handleApply = () => {
    setFilters(local);
    setFilterOpen(false);
  };

  const handleReset = () => {
    resetFilters();
    setLocal({ materials: [], sizes: [], colors: [], priceMin: null, priceMax: null });
  };

  return (
    <AnimatePresence>
      {filterOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setFilterOpen(false)}
            className="absolute inset-0 bg-black/40 z-40"
          />
          {/* Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-[20px] z-50 max-h-[60%] overflow-y-auto scrollbar-hide"
          >
            {/* Handle */}
            <div className="flex justify-center pt-3 pb-1">
              <div className="w-10 h-1 bg-divider rounded-full" />
            </div>

            <div className="px-4 pb-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Фильтры</h3>
                <button onClick={handleReset} className="text-sm text-text-secondary bg-transparent border-none cursor-pointer">
                  Сбросить
                </button>
              </div>

              {/* Materials */}
              <div className="mb-5">
                <div className="text-sm font-medium text-text-primary mb-2">Материал</div>
                <div className="flex flex-wrap gap-2">
                  {allMaterials.map((m) => (
                    <button
                      key={m}
                      onClick={() => toggleMaterial(m)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-colors ${
                        local.materials.includes(m)
                          ? 'bg-accent text-white border-accent'
                          : 'bg-transparent text-text-primary border-divider'
                      }`}
                    >
                      {m}
                    </button>
                  ))}
                </div>
              </div>

              {/* Sizes */}
              <div className="mb-5">
                <div className="text-sm font-medium text-text-primary mb-2">Размер</div>
                <div className="flex flex-wrap gap-2">
                  {allSizes.map((s) => (
                    <button
                      key={s}
                      onClick={() => toggleSize(s)}
                      className={`w-10 h-10 rounded-button text-xs font-medium border flex items-center justify-center transition-colors ${
                        local.sizes.includes(s)
                          ? 'bg-accent text-white border-accent'
                          : 'bg-transparent text-text-primary border-divider'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Colors */}
              <div className="mb-5">
                <div className="text-sm font-medium text-text-primary mb-2">Цвет</div>
                <div className="flex flex-wrap gap-3">
                  {allColors.map((c) => (
                    <button
                      key={c.name}
                      onClick={() => toggleColor(c.name)}
                      className="flex flex-col items-center gap-1 bg-transparent border-none cursor-pointer"
                    >
                      <div
                        className={`w-8 h-8 rounded-full border-2 transition-colors ${
                          local.colors.includes(c.name) ? 'border-accent' : 'border-divider'
                        }`}
                        style={{ backgroundColor: c.hex }}
                      />
                      <span className="text-[10px] text-text-secondary">{c.name}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Price range */}
              <div className="mb-6">
                <div className="text-sm font-medium text-text-primary mb-2">Цена</div>
                <div className="flex gap-3">
                  <input
                    type="number"
                    placeholder="от"
                    value={local.priceMin ?? ''}
                    onChange={(e) =>
                      setLocal((prev) => ({
                        ...prev,
                        priceMin: e.target.value ? Number(e.target.value) : null,
                      }))
                    }
                    className="flex-1 h-10 rounded-button border border-divider px-3 text-sm outline-none font-sans"
                  />
                  <input
                    type="number"
                    placeholder="до"
                    value={local.priceMax ?? ''}
                    onChange={(e) =>
                      setLocal((prev) => ({
                        ...prev,
                        priceMax: e.target.value ? Number(e.target.value) : null,
                      }))
                    }
                    className="flex-1 h-10 rounded-button border border-divider px-3 text-sm outline-none font-sans"
                  />
                </div>
              </div>

              {/* Apply */}
              <button
                onClick={handleApply}
                className="w-full h-12 bg-accent text-white rounded-button text-sm font-semibold cursor-pointer border-none"
              >
                Применить
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
