import { useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import TopBar from '../components/layout/TopBar';
import CategoryGrid from '../components/catalog/CategoryGrid';
import ProductGrid from '../components/catalog/ProductGrid';
import FilterSheet from '../components/catalog/FilterSheet';
import { useAppStore } from '../store/appStore';
import { categoryNames } from '../data/categories';
import { getProductsByCategory } from '../data/products';

export default function CatalogPage() {
  const currentCategory = useAppStore((s) => s.currentCategory);
  const setCurrentCategory = useAppStore((s) => s.setCurrentCategory);
  const searchOpen = useAppStore((s) => s.searchOpen);
  const searchQuery = useAppStore((s) => s.searchQuery);
  const toggleSearch = useAppStore((s) => s.toggleSearch);
  const setSearchQuery = useAppStore((s) => s.setSearchQuery);
  const setFilterOpen = useAppStore((s) => s.setFilterOpen);
  const pushOverlay = useAppStore((s) => s.pushOverlay);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [currentCategory]);

  const handleProductClick = (id: number) => {
    pushOverlay({ type: 'product', productId: id });
  };

  // Filter products by search query
  const products = currentCategory ? getProductsByCategory(currentCategory) : [];
  const filtered = useMemo(() => {
    if (!searchQuery) return products;
    const q = searchQuery.toLowerCase();
    return products.filter((p) => p.title.toLowerCase().includes(q));
  }, [products, searchQuery]);

  return (
    <div className="flex flex-col h-full">
      <AnimatePresence mode="wait">
        {!currentCategory ? (
          <motion.div
            key="categories"
            className="flex flex-col h-full"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            <TopBar title="Каталог" />
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide">
              <CategoryGrid onCategorySelect={setCurrentCategory} />
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="products"
            className="flex flex-col h-full relative"
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.2 }}
          >
            <TopBar
              title={categoryNames[currentCategory] ?? 'Каталог'}
              onBack={() => {
                setCurrentCategory(null);
                if (searchOpen) toggleSearch();
              }}
              showSearch
              searchOpen={searchOpen}
              searchQuery={searchQuery}
              onSearchOpen={toggleSearch}
              onSearchClose={toggleSearch}
              onSearchChange={setSearchQuery}
              onFilterOpen={() => setFilterOpen(true)}
            />
            <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide">
              <ProductGrid products={filtered} onProductClick={handleProductClick} />
            </div>
            <FilterSheet />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
