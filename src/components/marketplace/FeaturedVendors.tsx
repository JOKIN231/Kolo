import React from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { DEV_PRODUCTS, DEV_VENDORS } from '../../data/devCatalog';

interface FeaturedVendorsProps {
  onSelectVendor: (vendorId: string) => void;
}

export const FeaturedVendors: React.FC<FeaturedVendorsProps> = ({ onSelectVendor }) => {
  const approvedVendors = DEV_VENDORS.filter((v) => v.status === 'approved' && v.featured);

  return (
    <section id="kolo-brands" className="bg-[#071B3A] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-white/15">
          <div>
            <p className="text-xs font-semibold text-white/75 tracking-wide">
              Monrovia Partner Directory
            </p>
            <h2 className="mt-1 font-editorial text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Featured Local Brands
            </h2>
            <p className="mt-2 text-sm text-slate-300 max-w-xl">
              Every brand on KOLO is vetted for craft, authenticity, and local fulfilment across Monrovia.
            </p>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Phase 1 Directory · Fashion Market
          </span>
        </div>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {approvedVendors.map((vendor) => {
            const productCount = DEV_PRODUCTS.filter(
              (p) => p.vendorId === vendor.id && p.isAvailable
            ).length;

            return (
              <article
                key={vendor.id}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 flex flex-col justify-between gap-6 hover:bg-white/10 hover:border-white/25 transition-colors"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-display font-bold text-sm tracking-wider shrink-0 border border-white/20"
                      style={{ backgroundColor: vendor.accentColor }}
                      aria-hidden="true"
                    >
                      {vendor.monogram}
                    </div>
                    <span className="text-xs font-mono tabular-nums text-slate-300">
                      {productCount} {productCount === 1 ? 'listing' : 'listings'}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-editorial text-xl font-bold text-white">
                      {vendor.name}
                    </h3>
                    <div className="mt-1.5 flex items-center gap-1.5 text-xs text-slate-300">
                      <MapPin className="w-3.5 h-3.5 shrink-0 text-[#BF0A30]" />
                      <span className="truncate">{vendor.neighborhood}</span>
                    </div>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                    {vendor.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectVendor(vendor.id)}
                  className="min-h-[44px] w-full px-4 py-2.5 rounded-lg bg-white text-[#071B3A] text-sm font-semibold hover:bg-[#BF0A30] hover:text-white transition-colors inline-flex items-center justify-between"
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
