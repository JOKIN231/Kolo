import React from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';
import { KoloLogo } from '../brand/KoloLogo';

export type ActiveNavSection = 'home' | 'catalog' | 'brands' | 'new-arrivals';

interface HeaderProps {
  activeSection: ActiveNavSection;
  cartCount: number;
  customerFirstName?: string;
  onNavigateHome: () => void;
  onNavigateCatalog: (preset?: 'all' | 'new-arrivals') => void;
  onNavigateBrands: () => void;
  onFocusSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  cartCount,
  customerFirstName,
  onNavigateHome,
  onNavigateCatalog,
  onNavigateBrands,
  onFocusSearch,
  onOpenAccount,
  onOpenCart,
}) => {
  const linkBase =
    'text-sm font-medium transition-colors whitespace-nowrap shrink-0 py-1 border-b-2';
  const activeCls = 'text-[#002868] border-[#BF0A30]';
  const inactiveCls = 'text-slate-600 border-transparent hover:text-[#071B3A]';

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand mark (single-line wordmark) */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002868] rounded-md whitespace-nowrap shrink-0"
          aria-label="KOLO Home"
        >
          <KoloLogo size="sm" />
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          <button
            type="button"
            onClick={onNavigateHome}
            className={`${linkBase} ${activeSection === 'home' ? activeCls : inactiveCls}`}
          >
            Home
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('all')}
            className={`${linkBase} ${activeSection === 'catalog' ? activeCls : inactiveCls}`}
          >
            Shop Fashion
          </button>
          <button
            type="button"
            onClick={() => onNavigateCatalog('new-arrivals')}
            className={`${linkBase} ${activeSection === 'new-arrivals' ? activeCls : inactiveCls}`}
          >
            New Arrivals
          </button>
          <button
            type="button"
            onClick={onNavigateBrands}
            className={`${linkBase} ${activeSection === 'brands' ? activeCls : inactiveCls}`}
          >
            Local Brands
          </button>
        </nav>

        {/* Zone 3: Action zone (Search, Account, Primary Cart button) */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Search fashion catalog"
            className="min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg text-slate-600 hover:text-[#002868] hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#002868]"
          >
            <Search className="w-5 h-5" />
          </button>

          <button
            type="button"
            onClick={onOpenAccount}
            aria-label={customerFirstName ? `Account (${customerFirstName})` : 'Customer Account'}
            className="min-h-[44px] min-w-[44px] sm:px-3 flex items-center justify-center gap-2 rounded-lg text-slate-600 hover:text-[#002868] hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#002868]"
          >
            <User className="w-5 h-5 shrink-0" />
            <span className="hidden lg:inline text-sm font-medium whitespace-nowrap shrink-0">
              {customerFirstName ? customerFirstName : 'Account'}
            </span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="min-h-[44px] px-3.5 sm:px-4 rounded-lg bg-[#002868] text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-[#071B3A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002868]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">Bag</span>
            <span className="font-mono tabular-nums text-xs bg-white/15 px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
