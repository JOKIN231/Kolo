import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { DEV_PRODUCTS, DEV_VENDORS } from './data/devCatalog';
import { useCart } from './hooks/useCart';
import { useCustomerSession } from './hooks/useCustomerSession';
import { FashionCategoryId } from './types/marketplace';
import { ActiveNavSection, Header } from './components/layout/Header';
import { MobileBottomNav, MobileNavTab } from './components/layout/MobileBottomNav';
import { Footer } from './components/layout/Footer';
import { HeroSection } from './components/marketplace/HeroSection';
import { EditorialShowcase } from './components/marketplace/EditorialShowcase';
import { CatalogSection, SortOption } from './components/marketplace/CatalogSection';
import { ProductCard } from './components/marketplace/ProductCard';
import { FeaturedVendors } from './components/marketplace/FeaturedVendors';
import { ProductDetailView } from './components/marketplace/ProductDetailView';
import { VendorStorefrontView } from './components/marketplace/VendorStorefrontView';
import { CartDrawer } from './components/cart/CartDrawer';
import { CheckoutView } from './components/cart/CheckoutView';
import { AccountPage } from './components/account/AccountPage';
import { AccountSubRoute } from './components/account/AccountOverview';
import { AuthViews } from './components/account/AuthViews';
import { AuthGateModal } from './components/auth/AuthGateModal';
import { AccountSuggestionModal } from './components/auth/AccountSuggestionModal';
import { WelcomeDialogueModal } from './components/marketplace/WelcomeDialogueModal';
import { OfflineIndicator } from './components/pwa/OfflineIndicator';

const SUGGESTION_DISMISSED_KEY = 'kolo_account_suggestion_dismissed_v1';

type ViewState =
  | { type: 'home' }
  | { type: 'explore' }
  | { type: 'brands' }
  | { type: 'product'; productId: string }
  | { type: 'vendor'; vendorId: string }
  | { type: 'checkout' }
  | { type: 'account'; tab: AccountSubRoute; orderId?: string }
  | { type: 'auth'; mode: 'signin' | 'register' | 'recovery' };

function isProtectedView(view: ViewState): boolean {
  return view.type === 'checkout' || view.type === 'account';
}

function parseHashRoute(hash: string): ViewState {
  // Strip any query parameters when routing; recovery tokens are never trusted from arbitrary URL params
  const withoutPrefix = hash.replace(/^#\/?/, '').split('?')[0].trim();
  const clean = withoutPrefix;

  if (!clean || clean === 'home') return { type: 'home' };
  if (clean === 'explore' || clean === 'explore/new') return { type: 'explore' };
  if (clean === 'brands') return { type: 'brands' };
  if (clean === 'checkout') return { type: 'checkout' };

  if (clean === 'auth' || clean === 'auth/signin' || clean === 'account/auth') {
    return { type: 'auth', mode: 'signin' };
  }
  if (clean === 'auth/register') {
    return { type: 'auth', mode: 'register' };
  }
  if (clean === 'auth/recovery' || clean === 'account/recovery') {
    return { type: 'auth', mode: 'recovery' };
  }

  if (clean === 'account') {
    return { type: 'account', tab: 'overview' };
  }
  if (clean === 'account/orders') {
    return { type: 'account', tab: 'orders' };
  }
  if (clean.startsWith('account/orders/')) {
    const orderId = decodeURIComponent(clean.slice('account/orders/'.length));
    return { type: 'account', tab: 'orders', orderId };
  }
  if (clean === 'account/addresses') {
    return { type: 'account', tab: 'addresses' };
  }
  if (clean === 'account/profile') {
    return { type: 'account', tab: 'profile' };
  }
  if (clean === 'account/settings') {
    return { type: 'account', tab: 'settings' };
  }

  if (clean.startsWith('product/')) {
    const productId = decodeURIComponent(clean.slice('product/'.length));
    if (DEV_PRODUCTS.some((p) => p.id === productId)) {
      return { type: 'product', productId };
    }
    return { type: 'explore' };
  }

  if (clean.startsWith('vendor/')) {
    const vendorId = decodeURIComponent(clean.slice('vendor/'.length));
    if (DEV_VENDORS.some((v) => v.id === vendorId)) {
      return { type: 'vendor', vendorId };
    }
    return { type: 'brands' };
  }

  return { type: 'home' };
}

function buildHashForView(view: ViewState, newArrivalsPreset = false): string {
  switch (view.type) {
    case 'home':
      return '#/';
    case 'explore':
      return newArrivalsPreset ? '#/explore/new' : '#/explore';
    case 'brands':
      return '#/brands';
    case 'product':
      return `#/product/${encodeURIComponent(view.productId)}`;
    case 'vendor':
      return `#/vendor/${encodeURIComponent(view.vendorId)}`;
    case 'checkout':
      return '#/checkout';
    case 'auth':
      if (view.mode === 'register') return '#/auth/register';
      if (view.mode === 'recovery') return '#/auth/recovery';
      return '#/auth';
    case 'account':
      if (view.tab === 'overview') return '#/account';
      if (view.tab === 'orders' && view.orderId) {
        return `#/account/orders/${encodeURIComponent(view.orderId)}`;
      }
      return `#/account/${view.tab}`;
  }
}

export default function App() {
  const {
    authStatus,
    authUser,
    isAuthenticated,
    customer,
    displayFirstName,
    addresses,
    defaultAddress,
    preferences,
    orders,
    signInWithCredentials,
    registerWithCredentials,
    signOut,
    deleteAccountPrototypeData,
    saveProfileDetails,
    upsertAddress,
    deleteAddress,
    setDefaultAddress,
    updatePreferences,
  } = useCustomerSession();

  const [view, setView] = useState<ViewState>(() => {
    if (typeof window === 'undefined') return { type: 'home' };
    const parsed = parseHashRoute(window.location.hash);
    if (!authUser && isProtectedView(parsed)) {
      return { type: 'home' };
    }
    return parsed;
  });

  const lastPublicViewRef = useRef<ViewState>({ type: 'home' });
  const [pendingAuthTarget, setPendingAuthTarget] = useState<ViewState | null>(() => {
    if (typeof window === 'undefined' || authUser) return null;
    const parsed = parseHashRoute(window.location.hash);
    return isProtectedView(parsed) ? parsed : null;
  });

  const [authGate, setAuthGate] = useState<{
    isOpen: boolean;
    reason: 'checkout' | 'account';
  }>(() => {
    if (typeof window !== 'undefined' && !authUser) {
      const parsed = parseHashRoute(window.location.hash);
      if (isProtectedView(parsed)) {
        return {
          isOpen: true,
          reason: parsed.type === 'checkout' ? 'checkout' : 'account',
        };
      }
    }
    return { isOpen: false, reason: 'account' };
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<FashionCategoryId>('all');
  const [selectedVendorFilter, setSelectedVendorFilter] = useState<string>('all');
  const [sortBy, setSortBy] = useState<SortOption>(() =>
    typeof window !== 'undefined' && window.location.hash === '#/explore/new'
      ? 'newest'
      : 'featured'
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWelcomeOpen, setIsWelcomeOpen] = useState(true);
  const [isSuggestionOpen, setIsSuggestionOpen] = useState(false);

  // Session-scoped dismissal state with clean in-memory fallback when sessionStorage is unavailable
  const suggestionDismissedFallbackRef = useRef(false);
  const viewedProductIdsRef = useRef<Set<string>>(new Set());

  const isSuggestionDismissed = useCallback((): boolean => {
    if (suggestionDismissedFallbackRef.current) return true;
    try {
      return sessionStorage.getItem(SUGGESTION_DISMISSED_KEY) === '1';
    } catch {
      return suggestionDismissedFallbackRef.current;
    }
  }, []);

  const markSuggestionDismissed = useCallback(() => {
    suggestionDismissedFallbackRef.current = true;
    try {
      sessionStorage.setItem(SUGGESTION_DISMISSED_KEY, '1');
    } catch {
      // Fallback ref already updated
    }
  }, []);

  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const {
    items: cartItems,
    totalCount: cartCount,
    subtotalUsd,
    getQuantityInCart,
    addItem,
    updateQuantity,
    removeItem,
  } = useCart(authUser?.id ?? null);

  // Track last safe public view so protected dismissals return gracefully
  useEffect(() => {
    if (!isProtectedView(view) && view.type !== 'auth') {
      lastPublicViewRef.current = view;
    }
  }, [view]);

  // Synchronize URL hash with guarded routing for Back/Forward & manual hash edits
  useEffect(() => {
    const handleHashChange = () => {
      const nextHash = window.location.hash;
      const parsed = parseHashRoute(nextHash);

      if (authStatus === 'guest' && isProtectedView(parsed)) {
        setPendingAuthTarget(parsed);
        setAuthGate({
          isOpen: true,
          reason: parsed.type === 'checkout' ? 'checkout' : 'account',
        });
        const fallbackView = lastPublicViewRef.current;
        const fallbackHash = buildHashForView(fallbackView);
        if (window.location.hash !== fallbackHash) {
          window.history.replaceState(null, '', fallbackHash);
        }
        setView(fallbackView);
        return;
      }

      setView(parsed);
      if (nextHash === '#/explore/new') {
        setSortBy('newest');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [authStatus]);

  // Strategic single-session floating account suggestion after meaningful product browsing
  useEffect(() => {
    if (
      authStatus === 'guest' &&
      view.type === 'product' &&
      !isWelcomeOpen &&
      !isCartOpen &&
      !authGate.isOpen &&
      !isSuggestionDismissed()
    ) {
      viewedProductIdsRef.current.add(view.productId);
      if (viewedProductIdsRef.current.size >= 2) {
        const timer = window.setTimeout(() => {
          if (!isSuggestionDismissed() && authStatus === 'guest') {
            markSuggestionDismissed();
            setIsSuggestionOpen(true);
          }
        }, 650);
        return () => window.clearTimeout(timer);
      }
    }
  }, [authStatus, view, isWelcomeOpen, isCartOpen, authGate.isOpen, isSuggestionDismissed, markSuggestionDismissed]);

  const navigateTo = useCallback(
    (nextView: ViewState, options?: { newArrivals?: boolean; focusSearch?: boolean }) => {
      if (authStatus === 'guest' && isProtectedView(nextView)) {
        setPendingAuthTarget(nextView);
        setIsCartOpen(false);
        setAuthGate({
          isOpen: true,
          reason: nextView.type === 'checkout' ? 'checkout' : 'account',
        });
        return;
      }

      const resolvedView: ViewState =
        authStatus === 'authenticated' &&
        nextView.type === 'auth' &&
        nextView.mode !== 'recovery'
          ? { type: 'account', tab: 'overview' }
          : nextView;

      const nextHash = buildHashForView(resolvedView, options?.newArrivals);
      if (window.location.hash !== nextHash) {
        window.location.hash = nextHash;
      }
      setView(resolvedView);
      setIsCartOpen(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });

      if (options?.focusSearch) {
        setTimeout(() => {
          searchInputRef.current?.focus();
        }, 100);
      }
    },
    [authStatus]
  );

  const navigateHome = () => navigateTo({ type: 'home' });

  const navigateExplore = (preset: 'all' | 'new-arrivals' = 'all') => {
    if (preset === 'new-arrivals') {
      setSortBy('newest');
      navigateTo({ type: 'explore' }, { newArrivals: true });
    } else {
      if (sortBy === 'newest' && window.location.hash === '#/explore/new') {
        setSortBy('featured');
      }
      navigateTo({ type: 'explore' });
    }
  };

  const navigateBrands = () => navigateTo({ type: 'brands' });

  const navigateAccount = (tab: AccountSubRoute = 'overview', orderId?: string) => {
    navigateTo({ type: 'account', tab, orderId });
  };

  const focusSearch = () => {
    navigateTo({ type: 'explore' }, { focusSearch: true });
  };

  const openProduct = (productId: string) => {
    navigateTo({ type: 'product', productId });
  };

  const openVendorStorefront = (vendorId: string) => {
    navigateTo({ type: 'vendor', vendorId });
  };

  const handleSelectCategoryFromFooter = (categoryId: FashionCategoryId) => {
    setSelectedCategory(categoryId);
    navigateTo({ type: 'explore' });
  };

  const openAuthScreen = (mode: 'signin' | 'register') => {
    setAuthGate((prev) => ({ ...prev, isOpen: false }));
    setIsSuggestionOpen(false);
    markSuggestionDismissed();
    const targetHash = mode === 'register' ? '#/auth/register' : '#/auth';
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setView({ type: 'auth', mode });
    setIsCartOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAuthSuccess = () => {
    const destination =
      pendingAuthTarget && isProtectedView(pendingAuthTarget)
        ? pendingAuthTarget
        : ({ type: 'account', tab: 'overview' } as ViewState);
    setPendingAuthTarget(null);
    const nextHash = buildHashForView(destination);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setView(destination);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDismissAuthGate = () => {
    setAuthGate((prev) => ({ ...prev, isOpen: false }));
    setPendingAuthTarget(null);
    const safeView = lastPublicViewRef.current;
    const safeHash = buildHashForView(safeView);
    if (window.location.hash !== safeHash && isProtectedView(parseHashRoute(window.location.hash))) {
      window.history.replaceState(null, '', safeHash);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    setPendingAuthTarget(null);
    navigateTo({ type: 'home' });
  };

  const handleDeleteAccount = async () => {
    await deleteAccountPrototypeData();
    setPendingAuthTarget(null);
    navigateTo({ type: 'home' });
  };

  const featuredProducts = useMemo(
    () => DEV_PRODUCTS.filter((p) => p.isAvailable && p.isFeatured).slice(0, 4),
    []
  );

  const activeProduct =
    view.type === 'product'
      ? DEV_PRODUCTS.find((p) => p.id === view.productId)
      : undefined;

  const activeVendor =
    view.type === 'vendor'
      ? DEV_VENDORS.find((v) => v.id === view.vendorId)
      : undefined;

  // Strictly match active state to actual route / cart state
  const headerActiveSection: ActiveNavSection = isCartOpen
    ? null
    : view.type === 'home'
    ? 'home'
    : view.type === 'explore'
    ? sortBy === 'newest'
      ? 'new-arrivals'
      : 'explore'
    : view.type === 'brands'
    ? 'brands'
    : null;

  const mobileActiveTab: MobileNavTab = isCartOpen
    ? 'bag'
    : view.type === 'home'
    ? 'home'
    : view.type === 'explore'
    ? 'explore'
    : view.type === 'brands'
    ? 'brands'
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#071B3A]">
      <Header
        activeSection={headerActiveSection}
        cartCount={cartCount}
        isAuthenticated={isAuthenticated}
        customerFirstName={displayFirstName}
        onNavigateHome={navigateHome}
        onNavigateExplore={navigateExplore}
        onNavigateBrands={navigateBrands}
        onFocusSearch={focusSearch}
        onOpenAccount={() => navigateAccount('overview')}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        {view.type === 'home' && (
          <>
            <HeroSection
              customerFirstName={displayFirstName}
              onSelectBrand={openVendorStorefront}
              onShopNow={() => navigateExplore('all')}
              onBrandsClick={navigateBrands}
              onOpenGuide={() => setIsWelcomeOpen(true)}
            />

            <EditorialShowcase onSelectBrand={openVendorStorefront} />

            {/* Homepage Featured Pieces Preview */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#E2E8F0]">
                <div>
                  <p className="text-xs font-semibold text-[#002868] tracking-wide">
                    Curated Highlights
                  </p>
                  <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-[#071B3A] tracking-tight">
                    Featured Fashion
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => navigateExplore('all')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#002868] hover:text-[#BF0A30] transition-colors self-start sm:self-auto"
                >
                  <span>Explore All Fashion</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="mt-6 grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
                {featuredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    vendor={DEV_VENDORS.find((v) => v.id === product.vendorId)}
                    onSelectProduct={openProduct}
                    onSelectVendor={openVendorStorefront}
                  />
                ))}
              </div>
            </section>

            <FeaturedVendors onSelectVendor={openVendorStorefront} />
          </>
        )}

        {view.type === 'explore' && (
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
        )}

        {view.type === 'brands' && (
          <FeaturedVendors onSelectVendor={openVendorStorefront} headingAsPageTitle />
        )}

        {view.type === 'product' && activeProduct && (
          <ProductDetailView
            product={activeProduct}
            getQuantityInCart={getQuantityInCart}
            onAddToCart={addItem}
            onBack={() => navigateExplore('all')}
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

        {view.type === 'auth' && (
          <AuthViews
            initialTab={view.mode === 'register' ? 'register' : 'signin'}
            isRecoveryRoute={view.mode === 'recovery'}
            bagCount={cartCount}
            redirectReason={
              pendingAuthTarget?.type === 'checkout'
                ? 'checkout'
                : pendingAuthTarget?.type === 'account'
                ? 'account'
                : null
            }
            onSignIn={signInWithCredentials}
            onRegister={registerWithCredentials}
            onAuthSuccess={handleAuthSuccess}
            onBackToShopping={() => navigateTo(lastPublicViewRef.current)}
          />
        )}

        {/* Strictly gated protected routes: Checkout and Customer Account only render when authenticated */}
        {isAuthenticated && view.type === 'checkout' && (
          <CheckoutView
            items={cartItems}
            subtotalUsd={subtotalUsd}
            customer={customer}
            addresses={addresses}
            defaultAddress={defaultAddress}
            onBackToShop={() => navigateExplore('all')}
          />
        )}

        {isAuthenticated && view.type === 'account' && (
          <AccountPage
            activeTab={view.tab}
            selectedOrderId={view.orderId}
            customer={customer}
            displayFirstName={displayFirstName}
            addresses={addresses}
            defaultAddress={defaultAddress}
            preferences={preferences}
            orders={orders}
            onNavigateTab={navigateAccount}
            onBackToMarketplace={navigateHome}
            onShopNow={() => navigateExplore('all')}
            onSaveProfile={saveProfileDetails}
            onUpsertAddress={upsertAddress}
            onDeleteAddress={deleteAddress}
            onSetDefaultAddress={setDefaultAddress}
            onUpdatePreferences={updatePreferences}
            onSignOut={handleSignOut}
            onDeleteAccount={handleDeleteAccount}
          />
        )}
      </main>

      <Footer
        onSelectCategory={handleSelectCategoryFromFooter}
        onNavigateBrands={navigateBrands}
        onNavigateHome={navigateHome}
      />

      <MobileBottomNav
        activeTab={mobileActiveTab}
        cartCount={cartCount}
        onSelectHome={navigateHome}
        onSelectExplore={() => navigateExplore('all')}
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
          navigateTo({ type: 'checkout' });
        }}
      />

      <AuthGateModal
        isOpen={authGate.isOpen}
        reason={authGate.reason}
        hasBagItems={cartCount > 0}
        onSignIn={() => openAuthScreen('signin')}
        onCreateAccount={() => openAuthScreen('register')}
        onDismiss={handleDismissAuthGate}
      />

      <AccountSuggestionModal
        isOpen={isSuggestionOpen}
        onCreateAccount={() => {
          setPendingAuthTarget({ type: 'account', tab: 'overview' });
          openAuthScreen('register');
        }}
        onSignIn={() => {
          setPendingAuthTarget({ type: 'account', tab: 'overview' });
          openAuthScreen('signin');
        }}
        onContinueAsGuest={() => {
          markSuggestionDismissed();
          setIsSuggestionOpen(false);
        }}
      />

      <WelcomeDialogueModal
        isOpen={isWelcomeOpen}
        customerFirstName={displayFirstName}
        onClose={() => setIsWelcomeOpen(false)}
        onSelectBrand={openVendorStorefront}
        onSearchCatalog={focusSearch}
      />

      <OfflineIndicator />
    </div>
  );
}
