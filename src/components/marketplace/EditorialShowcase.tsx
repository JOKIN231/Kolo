import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/devCatalog';

interface EditorialShowcaseProps {
  onSelectBrand: (vendorId: string) => void;
}

const ASSURANCE_ITEMS = [
  {
    index: '01.',
    title: 'Curated in Monrovia',
    detail: 'Independent Liberian fashion houses and tailors',
  },
  {
    index: '02.',
    title: 'Verified Studios',
    detail: 'Manually reviewed boutiques before listing',
  },
  {
    index: '03.',
    title: 'Accurate Sizing & Stock',
    detail: 'Availability tracked per size and colourway',
  },
  {
    index: '04.',
    title: 'Transparent USD Pricing',
    detail: 'Clear pricing with no hidden checkout markups',
  },
];

const SPOTLIGHT_BRANDS = [
  {
    vendorId: 'vendor-zig-customized',
    title: 'Zig Customized',
    subtitle: 'Bespoke Tailoring & Linen · Sinkor',
    imageUrl: HERO_SLIDES[1].imageUrl,
  },
  {
    vendorId: 'vendor-big-drip',
    title: 'Big Drip',
    subtitle: 'Coastal Urban Streetwear · Congo Town',
    imageUrl: HERO_SLIDES[2].imageUrl,
  },
  {
    vendorId: 'vendor-too-easy',
    title: 'Too Easy',
    subtitle: 'Architectural Womenswear · Broad Street',
    imageUrl: HERO_SLIDES[3].imageUrl,
  },
];

export const EditorialShowcase: React.FC<EditorialShowcaseProps> = ({ onSelectBrand }) => {
  return (
    <section className="bg-[#F8FAFC] border-b border-[#E2E8F0]">
      {/* 4-Column Architectural Assurance Bar */}
      <div className="border-b border-[#E2E8F0] bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-[#E2E8F0]">
            {ASSURANCE_ITEMS.map((item) => (
              <div key={item.index} className="py-5 sm:px-5 first:sm:pl-0 last:sm:pr-0">
                <p className="text-xs font-mono text-[#BF0A30] font-medium">{item.index}</p>
                <p className="mt-1 font-display text-sm font-bold text-[#071B3A]">{item.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Curated 3-House Editorial Triptych */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-semibold text-[#002868] tracking-wide">
              Featured Monrovia Houses
            </p>
            <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-[#071B3A] tracking-tight">
              The Launch Collections
            </h2>
          </div>
          <p className="text-sm text-slate-600 max-w-md">
            Step directly into the ateliers defining contemporary Liberian style across tailoring, streetwear, and womenswear.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {SPOTLIGHT_BRANDS.map((spot) => (
            <button
              key={spot.vendorId}
              type="button"
              onClick={() => onSelectBrand(spot.vendorId)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#071B3A] border border-[#E2E8F0] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#002868]"
            >
              <img
                src={spot.imageUrl}
                alt={spot.title}
                referrerPolicy="no-referrer"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/90 via-[#071B3A]/30 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 flex items-end justify-between gap-3 text-white">
                <div>
                  <h3 className="font-editorial text-xl sm:text-2xl font-bold leading-tight">
                    {spot.title}
                  </h3>
                  <p className="mt-1 text-xs text-white/85">{spot.subtitle}</p>
                </div>
                <span className="w-10 h-10 rounded-full bg-white/15 backdrop-blur-sm border border-white/25 flex items-center justify-center shrink-0 group-hover:bg-[#BF0A30] group-hover:border-[#BF0A30] transition-colors">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
};
