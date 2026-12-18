import React from 'react';
import { Search, ShoppingBag, User } from 'lucide-react';
import { KoloLogo } from '../brand/KoloLogo';

export type ActiveNavSection = 'home' | 'explore' | 'brands' | 'new-arrivals' | null;

interface HeaderProps {
  activeSection: ActiveNavSection;
  cartCount: number;
  isAuthenticated: boolean;
  customerFirstName?: string;
  onNavigateHome: () => void;
  onNavigateExplore: (preset?: 'all' | 'new-arrivals') => void;
  onNavigateBrands: () => void;
  onFocusSearch: () => void;
  onOpenAccount: () => void;
  onOpenCart: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  cartCount,
  isAuthenticated,
  customerFirstName,
  onNavigateHome,
  onNavigateExplore,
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
        {/* Zone 1: Brand mark */}
        <button
          type="button"
          onClick={onNavigateHome}
          className="flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#002868] rounded-md whitespace-nowrap shrink-0"
          aria-label="KOLO Home"
        >
          <KoloLogo size="sm" />
        </button>

        {/* Zone 2: Desktop single-line navigation links */}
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
            onClick={() => onNavigateExplore('all')}
            className={`${linkBase} ${activeSection === 'explore' ? activeCls : inactiveCls}`}
          >
            Explore
          </button>
          <button
            type="button"
            onClick={() => onNavigateExplore('new-arrivals')}
            className={`${linkBase} ${activeSection === 'new-arrivals' ? activeCls : inactiveCls}`}
          >
            New Arrivals
          </button>
          <button
            type="button"
            onClick={onNavigateBrands}
            className={`${linkBase} ${activeSection === 'brands' ? activeCls : inactiveCls}`}
          >
            Brands
          </button>
        </nav>

        {/* Zone 3: Action zone (Search, Account, Desktop Bag) */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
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
            aria-label={
              isAuthenticated && customerFirstName
                ? `Account (${customerFirstName})`
                : 'Sign in or open account'
            }
            className="min-h-[44px] min-w-[44px] md:px-3 flex items-center justify-center gap-2 rounded-lg text-slate-600 hover:text-[#002868] hover:bg-slate-50 transition-colors focus-visible:outline-2 focus-visible:outline-[#002868]"
          >
            <User className="w-5 h-5 shrink-0" />
            <span className="hidden lg:inline text-sm font-medium whitespace-nowrap shrink-0">
              {isAuthenticated ? customerFirstName || 'Account' : 'Sign In'}
            </span>
          </button>

          {/* Desktop-only Bag button (mobile uses bottom navigation Bag tab) */}
          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping bag, ${cartCount} items`}
            className="hidden md:inline-flex min-h-[44px] px-4 rounded-lg bg-[#002868] text-white text-sm font-medium items-center gap-2 hover:bg-[#071B3A] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002868]"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="whitespace-nowrap">Bag</span>
            <span className="font-sans tabular-nums text-xs font-semibold bg-white/15 px-1.5 py-0.5 rounded">
              {cartCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
