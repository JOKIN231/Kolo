import React from 'react';
import { FASHION_CATEGORIES } from '../../data/devCatalog';
import { FashionCategoryId } from '../../types/marketplace';
import { KoloLogo } from '../brand/KoloLogo';
import { PWAInstallButton } from '../pwa/PWAInstallButton';

interface FooterProps {
  onSelectCategory: (categoryId: FashionCategoryId) => void;
  onNavigateBrands: () => void;
  onNavigateHome: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  onSelectCategory,
  onNavigateBrands,
  onNavigateHome,
}) => {
  return (
    <footer className="bg-[#071B3A] text-white border-t border-white/15 pb-20 md:pb-0">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/15">
          {/* Brand Summary */}
          <div className="md:col-span-5 space-y-4">
            <button
              type="button"
              onClick={onNavigateHome}
              className="focus-visible:outline-2 focus-visible:outline-white rounded"
            >
              <KoloLogo inverted size="md" />
            </button>
            <p className="text-sm text-slate-300 leading-relaxed max-w-sm">
              Liberia’s Local Fashion Marketplace — launching in Monrovia. Discover. Shop. Support Local.
            </p>
            <div className="pt-2">
              <PWAInstallButton variant="footer" />
            </div>
          </div>

          {/* Fashion Categories */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white mb-4">Fashion Categories</h3>
            <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-sm text-slate-300">
              {FASHION_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    className="hover:text-white transition-colors text-left"
                  >
                    {cat.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Monrovia Contact & Phase Info */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-sm font-semibold text-white mb-4">Monrovia Operations</h3>
            <p className="text-sm text-slate-300">Monrovia, Republic of Liberia</p>
            <p className="text-sm text-slate-300">Active Launch Market: Fashion</p>
            <button
              type="button"
              onClick={onNavigateBrands}
              className="text-sm text-white underline underline-offset-4 hover:text-slate-200 transition-colors"
            >
              Explore Featured Local Brands
            </button>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} KOLO Liberia. All rights reserved.</p>
          <p>
            Phase 1 Frontend Foundation — Sample Monrovia fashion listings shown for layout &amp; workflow verification prior to database connection.
          </p>
        </div>
      </div>
    </footer>
  );
};
