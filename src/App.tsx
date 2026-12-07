import { useEffect, useMemo, useState } from 'react';
import { DEMO_PROFILE, PRODUCTS, SAMPLE_ORDERS } from './data/products';
import {
  CartItem,
  FilterCategory,
  OrderRecord,
  Product,
  SortOption,
  UserProfile,
} from './types/store';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { CraftSection } from './components/CraftSection';
import { Footer } from './components/Footer';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { OrderTrackerModal } from './components/OrderTrackerModal';
import { MobileBottomNav } from './components/MobileBottomNav';
import {
  ContactModal,
  MobileCategorySheet,
} from './components/MobileSupportModals';
import { ProfileModal } from './components/ProfileModal';

const CART_STORAGE_KEY = 'kara_bd_winter_cart_v1';
const ORDERS_STORAGE_KEY = 'kara_bd_winter_orders_v1';
const PROFILE_STORAGE_KEY = 'kara_bd_winter_profile_v1';
const WISHLIST_STORAGE_KEY = 'kara_bd_winter_wishlist_v1';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isBagOpen, setIsBagOpen] = useState(false);
  const [drawerInitialStep, setDrawerInitialStep] = useState<'bag' | 'checkout'>('bag');
  const [isTrackerOpen, setIsTrackerOpen] = useState(false);
  const [isCategorySheetOpen, setIsCategorySheetOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [trackerOrderId, setTrackerOrderId] = useState('KR-2604');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const [profile, setProfile] = useState<UserProfile>(() => {
    try {
      const raw = localStorage.getItem(PROFILE_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as UserProfile) : DEMO_PROFILE;
    } catch {
      return DEMO_PROFILE;
    }
  });

  const [wishlistIds, setWishlistIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const raw = localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });

  const [orders, setOrders] = useState<OrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(ORDERS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as OrderRecord[];
        return parsed.length > 0 ? parsed : SAMPLE_ORDERS;
      }
      return SAMPLE_ORDERS;
    } catch {
      return SAMPLE_ORDERS;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(PROFILE_STORAGE_KEY, JSON.stringify(profile));
    } catch {
      // Ignore storage quota errors
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const matchesCategory =
        activeCategory === 'All' || product.category === activeCategory;
      const matchesQuery =
        !query ||
        product.name.toLowerCase().includes(query) ||
        product.fabricSummary.toLowerCase().includes(query) ||
        product.category.toLowerCase().includes(query) ||
        product.sku.toLowerCase().includes(query);
      return matchesCategory && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortBy]);

  const wishlistProducts = useMemo(
    () => PRODUCTS.filter((product) => wishlistIds.includes(product.id)),
    [wishlistIds]
  );

  const bagCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  const handleAddToBag = (
    product: Product,
    variantId: string,
    size: string,
    quantity = 1
  ) => {
    const variant =
      product.variants.find((v) => v.id === variantId) ?? product.variants[0];
    if (!variant) return;

    setCart((prev) => {
      const existingIndex = prev.findIndex(
        (item) =>
          item.productId === product.id &&
          item.variantId === variant.id &&
          item.size === size
      );
      if (existingIndex > -1) {
        return prev.map((item, idx) =>
          idx === existingIndex
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          variantId: variant.id,
          variantLabel: variant.label,
          size,
          name: product.name,
          sku: product.sku,
          price: product.price,
          image: product.image,
          quantity,
        },
      ];
    });

    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  const handleCardAddToCart = (product: Product) => {
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    handleAddToBag(product, product.variants[0].id, defaultSize, 1);
  };

  const handleCardOrderNow = (product: Product) => {
    const defaultSize = product.sizes.includes('M') ? 'M' : product.sizes[0];
    handleAddToBag(product, product.variants[0].id, defaultSize, 1);
    setDrawerInitialStep('checkout');
    setIsBagOpen(true);
  };

  const handleModalOrderNow = (
    product: Product,
    variantId: string,
    size: string,
    quantity: number
  ) => {
    handleAddToBag(product, variantId, size, quantity);
    setDrawerInitialStep('checkout');
    setIsBagOpen(true);
  };

  const handleOpenBag = () => {
    setDrawerInitialStep('bag');
    setIsBagOpen(true);
  };

  const handleUpdateQuantity = (
    productId: string,
    variantId: string,
    size: string,
    delta: number
  ) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId &&
          item.variantId === variantId &&
          item.size === size
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (
    productId: string,
    variantId: string,
    size: string
  ) => {
    setCart((prev) =>
      prev.filter(
        (item) =>
          !(
            item.productId === productId &&
            item.variantId === variantId &&
            item.size === size
          )
      )
    );
  };

  const handlePlaceOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
  };

  const handleOpenTracker = (orderId = 'KR-2604') => {
    setTrackerOrderId(orderId);
    setIsTrackerOpen(true);
  };

  const handleGoHome = () => {
    setActiveCategory('All');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#121316] pb-16 md:pb-0">
      <Header
        bagCount={bagCount}
        onOpenBag={handleOpenBag}
        onOpenTracker={() => handleOpenTracker(orders[0]?.id ?? 'KR-2604')}
        onOpenProfile={() => setIsProfileOpen(true)}
        onSelectCategoryLink={(cat) => setActiveCategory(cat)}
      />

      <main className="flex-1">
        <Hero
          featuredProduct={PRODUCTS[0]}
          onInspectFeatured={(product) => setSelectedProduct(product)}
        />

        <CatalogSection
          products={filteredProducts}
          activeCategory={activeCategory}
          searchQuery={searchQuery}
          sortBy={sortBy}
          recentlyAddedId={recentlyAddedId}
          wishlistIds={wishlistIds}
          onCategoryChange={setActiveCategory}
          onSearchChange={setSearchQuery}
          onSortChange={setSortBy}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onAddToCart={handleCardAddToCart}
          onOrderNow={handleCardOrderNow}
          onToggleWishlist={handleToggleWishlist}
        />

        <CraftSection />
      </main>

      <Footer
        onSelectCategory={(cat) => setActiveCategory(cat)}
        onOpenTracker={() => handleOpenTracker(orders[0]?.id ?? 'KR-2604')}
        onOpenBag={handleOpenBag}
      />

      <MobileBottomNav
        bagCount={bagCount}
        onOpenCategories={() => setIsCategorySheetOpen(true)}
        onOpenContact={() => setIsContactOpen(true)}
        onGoHome={handleGoHome}
        onOpenBag={handleOpenBag}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={
          selectedProduct ? wishlistIds.includes(selectedProduct.id) : false
        }
        onClose={() => setSelectedProduct(null)}
        onAddToBag={handleAddToBag}
        onOrderNow={handleModalOrderNow}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        isOpen={isBagOpen}
        initialStep={drawerInitialStep}
        items={cart}
        profile={profile}
        onClose={() => setIsBagOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onPlaceOrder={handlePlaceOrder}
        onTrackOrder={(orderId) => handleOpenTracker(orderId)}
      />

      <OrderTrackerModal
        isOpen={isTrackerOpen}
        initialOrderId={trackerOrderId}
        orders={orders}
        onClose={() => setIsTrackerOpen(false)}
      />

      <MobileCategorySheet
        isOpen={isCategorySheetOpen}
        activeCategory={activeCategory}
        onClose={() => setIsCategorySheetOpen(false)}
        onSelectCategory={setActiveCategory}
      />

      <ContactModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
      />

      <ProfileModal
        isOpen={isProfileOpen}
        profile={profile}
        orders={orders}
        wishlistProducts={wishlistProducts}
        onClose={() => setIsProfileOpen(false)}
        onUpdateProfile={(updated) => setProfile(updated)}
        onResetDemoProfile={() => setProfile(DEMO_PROFILE)}
        onTrackOrder={(orderId) => handleOpenTracker(orderId)}
        onBrowseCollection={() => {
          document
            .getElementById('collection')
            ?.scrollIntoView({ behavior: 'smooth' });
        }}
        onToggleWishlist={handleToggleWishlist}
        onSelectProduct={(product) => setSelectedProduct(product)}
        onAddToCart={handleCardAddToCart}
        onOrderNow={handleCardOrderNow}
      />
    </div>
  );
}
