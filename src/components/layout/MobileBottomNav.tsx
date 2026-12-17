import React from 'react';
import { Home, Search, ShoppingBag, Store } from 'lucide-react';

interface MobileBottomNavProps {
  activeTab: 'home' | 'search' | 'brands' | 'bag';
  cartCount: number;
  onSelectHome: () => void;
  onSelectSearch: () => void;
  onSelectBrands: () => void;
  onSelectBag: () => void;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  activeTab,
  cartCount,
  onSelectHome,
  onSelectSearch,
  onSelectBrands,
  onSelectBag,
}) => {
  const itemCls = (isActive: boolean) =>
    `flex flex-col items-center justify-center min-h-[44px] py-1.5 transition-colors ${
      isActive ? 'text-[#002868]' : 'text-slate-500 hover:text-[#071B3A]'
    }`;

  return (
    <nav
      aria-label="Mobile Quick Navigation"
      className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#E2E8F0] pb-safe"
    >
      <div className="grid grid-cols-4 h-14 items-center">
        <button type="button" onClick={onSelectHome} className={itemCls(activeTab === 'home')}>
          <Home className="w-5 h-5" />
          <span className="text-[11px] font-medium mt-0.5">Home</span>
        </button>

        <button type="button" onClick={onSelectSearch} className={itemCls(activeTab === 'search')}>
          <Search className="w-5 h-5" />
          <span className="text-[11px] font-medium mt-0.5">Explore</span>
        </button>

        <button type="button" onClick={onSelectBrands} className={itemCls(activeTab === 'brands')}>
          <Store className="w-5 h-5" />
          <span className="text-[11px] font-medium mt-0.5">Brands</span>
        </button>

        <button
          type="button"
          onClick={onSelectBag}
          className={`${itemCls(activeTab === 'bag')} relative`}
        >
          <span className="relative">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute -top-1.5 -right-2.5 min-w-[16px] h-4 px-1 rounded-full bg-[#BF0A30] text-white text-[10px] font-mono tabular-nums font-semibold flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </span>
          <span className="text-[11px] font-medium mt-0.5">Bag</span>
        </button>
      </div>
    </nav>
  );
};
