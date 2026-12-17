import React from 'react';
import { Home, Search, ShoppingBag, Store } from 'lucide-react';

export type MobileNavTab = 'home' | 'explore' | 'brands' | 'bag' | null;

interface MobileBottomNavProps {
  activeTab: MobileNavTab;
  cartCount: number;
  onSelectHome: () => void;
  onSelectExplore: () => void;
  onSelectBrands: () => void;
  onSelectBag: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  cartCount,
  onSelectHome,
  onSelectExplore,
  onSelectBrands,
  onSelectBag,
}) => {
  const itemCls = (isActive: boolean) =>
    `relative flex flex-col items-center justify-center min-h-[44px] py-1.5 border-0 bg-transparent no-underline appearance-none transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#002868]/30 ${
      isActive ? 'text-[#002868] font-semibold' : 'text-slate-500 hover:text-[#071B3A]'
    }`;

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] pb-safe"
    >
      <div className="grid grid-cols-4 h-14 items-center">
        <button
          type="button"
          onClick={onSelectHome}
          aria-current={activeTab === 'home' ? 'page' : undefined}
          className={itemCls(activeTab === 'home')}
        >
          {activeTab === 'home' && (
            <span
              aria-hidden="true"
              className="absolute top-0 inset-x-4 h-0.5 bg-[#BF0A30] rounded-full pointer-events-none"
            />
          )}
          <Home className="w-5 h-5" />
          <span className="text-[11px] leading-tight mt-0.5 no-underline">Home</span>
        </button>

        <button
          type="button"
          onClick={onSelectExplore}
          aria-current={activeTab === 'explore' ? 'page' : undefined}
          className={itemCls(activeTab === 'explore')}
        >
          {activeTab === 'explore' && (
            <span
              aria-hidden="true"
              className="absolute top-0 inset-x-4 h-0.5 bg-[#BF0A30] rounded-full pointer-events-none"
            />
          )}
          <Search className="w-5 h-5" />
          <span className="text-[11px] leading-tight mt-0.5 no-underline">Explore</span>
        </button>

        <button
          type="button"
          onClick={onSelectBrands}
          aria-current={activeTab === 'brands' ? 'page' : undefined}
          className={itemCls(activeTab === 'brands')}
        >
          {activeTab === 'brands' && (
            <span
              aria-hidden="true"
              className="absolute top-0 inset-x-4 h-0.5 bg-[#BF0A30] rounded-full pointer-events-none"
            />
          )}
          <Store className="w-5 h-5" />
          <span className="text-[11px] leading-tight mt-0.5 no-underline">Brands</span>
        </button>

        <button
          type="button"
          onClick={onSelectBag}
          aria-current={activeTab === 'bag' ? 'page' : undefined}
          className={itemCls(activeTab === 'bag')}
        >
          {activeTab === 'bag' && (
            <span
              aria-hidden="true"
              className="absolute top-0 inset-x-4 h-0.5 bg-[#BF0A30] rounded-full pointer-events-none"
            />
          )}
          <span className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#BF0A30] text-white text-[10px] font-sans tabular-nums font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[11px] leading-tight mt-0.5 no-underline">Bag</span>
        </button>
      </div>
    </nav>
  );
};
