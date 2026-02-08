import { AnimatePresence, motion } from 'framer-motion';
import { useRef, useEffect } from 'react';
import AppShell from './components/layout/AppShell';
import BottomNav from './components/layout/BottomNav';
import CatalogPage from './pages/CatalogPage';
import FavoritesPage from './pages/FavoritesPage';
import CartPage from './pages/CartPage';
import ProfilePage from './pages/ProfilePage';
import ProductPage from './pages/ProductPage';
import ReviewsPage from './pages/ReviewsPage';
import CheckoutPage from './pages/CheckoutPage';
import OrdersPage from './components/profile/OrdersPage';
import BonusesPage from './components/profile/BonusesPage';
import AddressPage from './components/profile/AddressPage';
import SupportPage from './components/profile/SupportPage';
import { useAppStore } from './store/appStore';

const overlayVariants = {
  initial: { x: '100%', opacity: 0.5 },
  animate: { x: 0, opacity: 1 },
  exit: { x: '100%', opacity: 0.5 },
};

const tabVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

function TabContent() {
  const activeTab = useAppStore((s) => s.activeTab);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll to top when tab switches
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  return (
    <div ref={scrollRef} className="flex-1 overflow-hidden relative">
      <AnimatePresence mode="wait">
        {activeTab === 'catalog' && (
          <motion.div key="catalog" className="absolute inset-0" variants={tabVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.15 }}>
            <CatalogPage />
          </motion.div>
        )}
        {activeTab === 'favorites' && (
          <motion.div key="favorites" className="absolute inset-0" variants={tabVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.15 }}>
            <FavoritesPage />
          </motion.div>
        )}
        {activeTab === 'cart' && (
          <motion.div key="cart" className="absolute inset-0" variants={tabVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.15 }}>
            <CartPage />
          </motion.div>
        )}
        {activeTab === 'profile' && (
          <motion.div key="profile" className="absolute inset-0" variants={tabVariants} initial="initial" animate="animate" exit="exit" transition={{ duration: 0.15 }}>
            <ProfilePage />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function OverlayContent({ screen, onBack }: { screen: import('./types').OverlayScreen; onBack: () => void }) {
  switch (screen.type) {
    case 'product':
      return <ProductPage productId={screen.productId} onBack={onBack} />;
    case 'reviews':
      return <ReviewsPage productId={screen.productId} onBack={onBack} />;
    case 'checkout':
      return <CheckoutPage onBack={onBack} />;
    case 'orders':
      return <OrdersPage onBack={onBack} />;
    case 'bonuses':
      return <BonusesPage onBack={onBack} />;
    case 'address':
      return <AddressPage onBack={onBack} />;
    case 'support':
      return <SupportPage onBack={onBack} />;
  }
}

function overlayKey(screen: import('./types').OverlayScreen, idx: number) {
  const base = screen.type + '-' + idx;
  if ('productId' in screen) return base + '-' + screen.productId;
  return base;
}

function OverlayScreens() {
  const overlayStack = useAppStore((s) => s.overlayStack);
  const popOverlay = useAppStore((s) => s.popOverlay);

  return (
    <>
      {/* Render all stacked overlays below the top */}
      {overlayStack.slice(0, -1).map((screen, idx) => (
        <div key={overlayKey(screen, idx)} className="absolute inset-0 z-50 bg-bg">
          <OverlayContent screen={screen} onBack={popOverlay} />
        </div>
      ))}
      {/* Animate only the top overlay's entrance/exit */}
      <AnimatePresence>
        {overlayStack.length > 0 && (
          <motion.div
            key={overlayKey(overlayStack[overlayStack.length - 1], overlayStack.length - 1)}
            className="absolute inset-0 z-50 bg-bg"
            variants={overlayVariants}
            initial="initial"
            animate="animate"
            exit="exit"
            transition={{ type: 'spring', damping: 28, stiffness: 300 }}
          >
            <OverlayContent screen={overlayStack[overlayStack.length - 1]} onBack={popOverlay} />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function App() {
  const overlayStack = useAppStore((s) => s.overlayStack);
  const hasOverlay = overlayStack.length > 0;

  return (
    <AppShell>
      <TabContent />
      {!hasOverlay && <BottomNav />}
      <OverlayScreens />
    </AppShell>
  );
}
