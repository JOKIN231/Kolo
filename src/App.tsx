import React, { useRef, useState } from 'react';
import { DEV_PRODUCTS, DEV_VENDORS } from './data/devCatalog';
import { useCart } from './hooks/useCart';
import { useCustomerSession } from './hooks/useCustomerSession';
import { FashionCategoryId } from './types/marketplace';
import { ActiveNavSection, Header } from './components/layout/Header';
import { MobileBottomNav } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/marketplace/HeroSection';
import { EditorialShowcase } from './components/marketplace/EditorialShowcase';
import { CatalogSection, SortOption } from './components/marketplace/CatalogSection';
import { FeaturedVendors } from './components/marketplace/FeaturedVendors';
import { ProductDetailView } from './components/marketplace/ProductDetailView';
import { VendorStorefrontView } from './components/marketplace/VendorStorefrontView';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutView } from './components/cart/CheckoutView';
import { AccountModal } from './components/cart/AccountModal';
import { WelcomeDialogueModal } from './components/marketplace/WelcomeDialogueModal';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';

type ViewState =
  | { type: 'home' }
  | { type: 'product'; productId: string }
  | { type: 'vendor'; vendorId: string }
  | { type: 'checkout' };

export default function App() {
  const [view, setView] = useState<ViewState>({ type: 'home' });
  const [activeNav, setActiveNav] = useState<ActiveNavSection>('home');

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FashionCategoryId>('all');
  const [selectedVendorFilter, setSelectedVendorFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const {
    items: cartItems,
    totalCount: cartCount,
    subtotalUsd,
    getQuantityInCart,
    addItem,
    updateQuantity,
    removeItem,
  } = useCart();

  const { customer, signInLocalPreview, signOutLocalPreview } = useCustomerSession();

  const scrollToElement = (id: string) => {
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
  };

  const navigateHome = () => {
    setView({ type: 'home' });
    setActiveNav('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateCatalog = (preset: 'all' | 'new-arrivals' = 'all') => {
    setView({ type: 'home' });
    if (preset === 'new-arrivals') {
      setSortBy('newest');
      setActiveNav('new-arrivals');
    } else {
      setActiveNav('catalog');
    }
    scrollToElement('kolo-catalog');
  };

  const navigateBrands = () => {
    setView({ type: 'home' });
    setActiveNav('brands');
    scrollToElement('kolo-brands');
  };

  const focusSearch = () => {
    setView({ type: 'home' });
    setActiveNav('catalog');
    setTimeout(() => {
      document.getElementById('kolo-catalog')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      searchInputRef.current?.focus();
    }, 80);
  };

  const openProduct = (productId: string) => {
    setView({ type: 'product', productId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openVendorStorefront = (vendorId: string) => {
    setView({ type: 'vendor', vendorId });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategoryFromFooter = (categoryId: FashionCategoryId) => {
    setSelectedCategory(categoryId);
    setView({ type: 'home' });
    setActiveNav('catalog');
    scrollToElement('kolo-catalog');
  };

  const activeProduct =
    view.type === 'product'
      ? DEV_PRODUCTS.find((p) => p.id === view.productId)
      : undefined;

  const activeVendor =
    view.type === 'vendor'
      ? DEV_VENDORS.find((v) => v.id === view.vendorId)
      : undefined;

  const mobileTab: 'home' | 'search' | 'brands' | 'bag' = isCartOpen
    ? 'bag'
    : activeNav === 'brands' || view.type === 'vendor'
    ? 'brands'
    : activeNav === 'catalog' || activeNav === 'new-arrivals'
    ? 'search'
    : 'home';

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071B3A]">
      <Header
        activeSection={activeNav}
        cartCount={cartCount}
        customerFirstName={customer?.firstName}
        onNavigateHome={navigateHome}
        onNavigateCatalog={navigateCatalog}
        onNavigateBrands={navigateBrands}
        onFocusSearch={focusSearch}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {view.type === 'home' && (
          <>
            <HeroSection
              customerFirstName={customer?.firstName}
              onSelectBrand={openVendorStorefront}
              onBrowseAll={() => navigateCatalog('all')}
              onBrandsClick={navigateBrands}
              onOpenGuide={() => setIsWelcomeOpen(true)}
            />

            <EditorialShowcase onSelectBrand={openVendorStorefront} />

            <CatalogSection
              searchQuery={searchQuery}
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              selectedVendorId={selectedVendorFilter}
              onVendorChange={setSelectedVendorFilter}
              sortBy={sortBy}
              onSortChange={setSortBy}
              searchInputRef={searchInputRef}
              onSelectProduct={openProduct}
              onSelectVendor={openVendorStorefront}
            />

            <FeaturedVendors onSelectVendor={openVendorStorefront} />
          </>
        )}

        {view.type === 'product' && activeProduct && (
          <ProductDetailView
            product={activeProduct}
            getQuantityInCart={getQuantityInCart}
            onAddToCart={addItem}
            onBack={() => {
              setView({ type: 'home' });
              scrollToElement('kolo-catalog');
            }}
            onSelectProduct={openProduct}
            onSelectVendor={openVendorStorefront}
            onOpenCart={() => setIsCartOpen(true)}
          />
        )}

        {view.type === 'vendor' && activeVendor && (
          <VendorStorefrontView
            vendor={activeVendor}
            onBack={navigateBrands}
            onSelectProduct={openProduct}
          />
        )}

        {view.type === 'checkout' && (
          <CheckoutView
            items={cartItems}
            subtotalUsd={subtotalUsd}
            customer={customer}
            onBackToShop={navigateHome}
          />
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategoryFromFooter}
        onNavigateBrands={navigateBrands}
        onNavigateHome={navigateHome}
      />

      <MobileBottomNav
        activeTab={mobileTab}
        cartCount={cartCount}
        onSelectHome={navigateHome}
        onSelectSearch={focusSearch}
        onSelectBrands={navigateBrands}
        onSelectBag={() => setIsCartOpen(true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        subtotalUsd={subtotalUsd}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={updateQuantity}
        onRemoveItem={removeItem}
        onProceedToCheckout={() => {
          setIsCartOpen(false);
          setView({ type: 'checkout' });
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <AccountModal
        isOpen={isAccountOpen}
        customer={customer}
        onClose={() => setIsAccountOpen(false)}
        onSaveProfile={signInLocalPreview}
        onSignOut={signOutLocalPreview}
      />

      <WelcomeDialogueModal
        isOpen={isWelcomeOpen}
        customerFirstName={customer?.firstName}
        onClose={() => setIsWelcomeOpen(false)}
        onSelectBrand={openVendorStorefront}
        onSearchCatalog={focusSearch}
      />

      <OfflineIndicator />
    </div>
  );
}
