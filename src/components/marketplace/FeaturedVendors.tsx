import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { DEV_PRODUCTS, DEV_VENDORS, FASHION_CATEGORIES } from '../../data/devCatalog';

interface FeaturedVendorsProps {
  onSelectVendor: (vendorId: string) => void;
  headingAsPageTitle?: boolean;
}

export const FeaturedVendors: React.FC<FeaturedVendorsProps> = ({
  onSelectVendor,
  headingAsPageTitle = false,
}) => {
  const approvedVendors = DEV_VENDORS.filter((v) => v.status === 'approved' && v.featured);

  return (
    <section id="kolo-brands" className="bg-[#071B3A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold text-white/75 tracking-wide">
              Discover Local Boutiques
            </p>
            {headingAsPageTitle ? (
              <h1 className="mt-1 font-editorial text-2xl sm:text-4xl font-bold text-white tracking-tight">
                Local Fashion Brands
              </h1>
            ) : (
              <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
                Featured Local Brands
              </h2>
            )}
            <p className="mt-1.5 text-sm text-slate-300 max-w-xl">
              Explore independent Liberian fashion studios, tailors, and boutiques across Monrovia.
            </p>
          </div>
          <span className="text-xs font-sans tabular-nums text-slate-300">
            {approvedVendors.length} Boutiques in Monrovia
          </span>
        </div>

        <div className="mt-6 sm:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {approvedVendors.map((vendor) => {
            const productCount = DEV_PRODUCTS.filter(
              (p) => p.vendorId === vendor.id && p.isAvailable
            ).length;
            const primaryCategory =
              FASHION_CATEGORIES.find((c) => c.id === vendor.categories[0])?.name ?? 'Fashion';

            return (
              <article
                key={vendor.id}
                className="rounded-xl border border-white/15 bg-white/5 p-4 sm:p-5 flex flex-col justify-between gap-4 hover:bg-white/10 hover:border-white/25 transition-colors"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="w-9 h-9 rounded-lg flex items-center justify-center text-white font-display font-bold text-xs tracking-wider shrink-0 border border-white/20"
                        style={{ backgroundColor: vendor.accentColor }}
                        aria-hidden="true"
                      >
                        {vendor.monogram}
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-editorial text-lg font-bold text-white leading-tight truncate">
                          {vendor.name}
                        </h3>
                        <p className="text-xs text-slate-300 truncate">
                          {primaryCategory}
                        </p>
                      </div>
                    </div>

                    <span className="text-xs font-sans tabular-nums text-slate-300 shrink-0">
                      {productCount} {productCount === 1 ? 'item' : 'items'}
                    </span>
                  </div>

                  <div className="flex items-center gap-1.5 text-xs text-slate-300">
                    <MapPin className="w-3.5 h-3.5 shrink-0 text-[#BF0A30]" />
                    <span className="truncate">{vendor.neighborhood}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed line-clamp-2">
                    {vendor.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectVendor(vendor.id)}
                  className="min-h-[42px] w-full px-3.5 py-2 rounded-lg bg-white text-[#071B3A] text-xs sm:text-sm font-semibold hover:bg-[#BF0A30] hover:text-white transition-colors inline-flex items-center justify-between"
                >
                  <span>Visit Storefront</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
