import TopBar from '../components/layout/TopBar';
import ProductGrid from '../components/catalog/ProductGrid';
import EmptyState from '../components/ui/EmptyState';
import { products } from '../data/products';
import { useFavoritesStore } from '../store/favoritesStore';
import { useAppStore } from '../store/appStore';

export default function FavoritesPage() {
  const favoriteIds = useFavoritesStore((s) => s.favoriteIds);
  const pushOverlay = useAppStore((s) => s.pushOverlay);

  const favProducts = products.filter((p) => favoriteIds.has(p.id));

  return (
    <div className="flex flex-col h-full">
      <TopBar title="Избранное" />
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        {favProducts.length === 0 ? (
          <EmptyState
            icon={
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="w-12 h-12">
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            }
            title="Пока ничего нет"
            subtitle="Добавляйте товары в избранное"
          />
        ) : (
          <ProductGrid
            products={favProducts}
            onProductClick={(id) => pushOverlay({ type: 'product', productId: id })}
          />
        )}
      </div>
    </div>
  );
}
