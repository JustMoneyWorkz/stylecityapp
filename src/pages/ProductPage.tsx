import { useRef, useEffect } from 'react';
import TopBar from '../components/layout/TopBar';
import ProductCarousel from '../components/product/ProductCarousel';
import SizeSelector from '../components/product/SizeSelector';
import ColorSelector from '../components/product/ColorSelector';
import ReviewsSummary from '../components/product/ReviewsSummary';
import ActionBar from '../components/product/ActionBar';
import { getProductById, getProductImages, getProductMaterial, getProductSizes, getColorVariants } from '../data/products';
import { reviews } from '../data/reviews';
import { formatPrice } from '../utils';
import { useCartStore } from '../store/cartStore';
import { useAppStore } from '../store/appStore';

interface Props {
  productId: number;
  onBack: () => void;
}

export default function ProductPage({ productId, onBack }: Props) {
  const product = getProductById(productId);
  const pushOverlay = useAppStore((s) => s.pushOverlay);
  const popOverlay = useAppStore((s) => s.popOverlay);
  const addItem = useCartStore((s) => s.addItem);
  const inCart = useCartStore((s) => s.isInCart(productId));
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = 0;
  }, [productId]);

  if (!product) return null;

  const images = getProductImages(product);
  const material = getProductMaterial(product.category);
  const sizes = getProductSizes(product);
  const colors = getColorVariants(product);

  const avgRating = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length;

  const handleAddToCart = () => {
    if (inCart) return;
    addItem({
      id: product.id,
      title: product.title,
      meta: 'Размер: M',
      price: product.price,
      image: product.image,
      size: 'M',
      color: '',
    });
  };

  const handleColorSelect = (newProductId: number) => {
    if (newProductId !== productId) {
      popOverlay();
      pushOverlay({ type: 'product', productId: newProductId });
    }
  };

  return (
    <div className="flex flex-col h-full bg-bg">
      <TopBar title={product.title} onBack={onBack} />

      <div ref={scrollRef} className="flex-1 overflow-y-auto scrollbar-hide">
        {/* Carousel */}
        <ProductCarousel images={images} />

        {/* Body */}
        <div className="px-4 pt-4 pb-4 space-y-5">
          {/* Name + Price */}
          <div>
            <h1 className="text-lg font-bold text-text-primary">{product.title}</h1>
            <div className="flex items-center gap-2 mt-1">
              <span
                className={`text-lg font-bold ${
                  product.oldPrice ? 'text-discount' : 'text-text-primary'
                }`}
              >
                {formatPrice(product.price)}
              </span>
              {product.oldPrice && (
                <span className="text-sm text-old-price line-through">
                  {formatPrice(product.oldPrice)}
                </span>
              )}
            </div>
          </div>

          {/* Reviews summary */}
          <ReviewsSummary
            averageRating={parseFloat(avgRating.toFixed(1))}
            totalReviews={24}
            onClick={() => pushOverlay({ type: 'reviews', productId })}
          />

          {/* Material */}
          <div>
            <div className="text-sm font-medium text-text-primary mb-1">Материал</div>
            <div className="text-sm text-text-secondary">{material}</div>
          </div>

          {/* Size selector */}
          <SizeSelector sizes={sizes} />

          {/* Color selector */}
          <ColorSelector colors={colors} onSelect={handleColorSelect} />
        </div>
      </div>

      {/* Sticky action bar */}
      <ActionBar
        inCart={inCart}
        onBuy={() => {}}
        onAddToCart={handleAddToCart}
      />
    </div>
  );
}
