import React, { useMemo } from 'react';
import { ArrowRight, MapPin } from 'lucide-react';
import { DEV_PRODUCTS, DEV_VENDORS, FASHION_CATEGORIES, HERO_SLIDES } from '../../data/devCatalog';
import { DynamicHeroBanner, DynamicHeroSlide } from '../ui/DynamicHeroBanner';

interface FeaturedVendorsProps {
  onSelectVendor: (vendorId: string) => void;
  headingAsPageTitle?: boolean;
}

const VENDOR_IMAGE_MAP: Record<string, string> = {
  'vendor-zig-customized': HERO_SLIDES[1].imageUrl,
  'vendor-big-drip': HERO_SLIDES[2].imageUrl,
  'vendor-too-easy': HERO_SLIDES[3].imageUrl,
  'vendor-mamba-leather': HERO_SLIDES[4].imageUrl,
};

export const FeaturedVendors: React.FC<FeaturedVendorsProps> = ({
  onSelectVendor,
  headingAsPageTitle = false,
}) => {
  const approvedVendors = DEV_VENDORS.filter((v) => v.status === 'approved' && v.featured);

  const brandHeroSlides: DynamicHeroSlide[] = useMemo(
    () => [
      {
        id: 'brands-atelier-hero',
        imageUrl: '/src/assets/images/hero_brands_atelier_1797557215520.jpg',
        imageAlt: 'Contemporary West African fashion tailoring workshop with linen blazer and cotton poplin bolts',
        chapterLabel: 'Monrovia Houses',
        eyebrow: 'Monrovia Fashion Houses · Brands',
        headline: 'Independent Studios',
        headlineAccent: 'Crafted in Liberia.',
        description:
          'Step inside Sinkor ateliers, Congo Town streetwear houses, Broad Street womenswear labels, and Mamba Point leatherworks.',
        primaryCtaLabel: 'Visit Zig Customized',
        onPrimaryCta: () => onSelectVendor('vendor-zig-customized'),
        secondaryCtaLabel: 'Visit Too Easy',
        onSecondaryCta: () => onSelectVendor('vendor-too-easy'),
      },
      {
        id: 'brands-zig-slide',
        imageUrl: HERO_SLIDES[1].imageUrl,
        imageAlt: 'Zig Customized bespoke linen tailoring studio in Sinkor',
        chapterLabel: 'Zig Customized',
        eyebrow: '12th Street, Sinkor',
        headline: 'Zig Customized',
        headlineAccent: 'Monrovia Tailoring.',
        description:
          'Bespoke tailored menswear, custom cotton-linen shirting, and pleated coastal trousers cut in Sinkor.',
        primaryCtaLabel: 'Visit Storefront',
        onPrimaryCta: () => onSelectVendor('vendor-zig-customized'),
      },
      {
        id: 'brands-big-drip-slide',
        imageUrl: HERO_SLIDES[2].imageUrl,
        imageAlt: 'Big Drip coastal streetwear lookbook from Congo Town',
        chapterLabel: 'Big Drip',
        eyebrow: 'Tubman Blvd, Congo Town',
        headline: 'Big Drip',
        headlineAccent: 'Streetwear Studio.',
        description:
          'Heavyweight 280gsm boxy cotton tees, overshirts, and relaxed unisex silhouettes shaped on Tubman Boulevard.',
        primaryCtaLabel: 'Visit Storefront',
        onPrimaryCta: () => onSelectVendor('vendor-big-drip'),
      },
      {
        id: 'brands-too-easy-slide',
        imageUrl: HERO_SLIDES[3].imageUrl,
        imageAlt: 'Too Easy modern womenswear in Broad Street Monrovia',
        chapterLabel: 'Too Easy',
        eyebrow: 'Broad Street, Central Monrovia',
        headline: 'Too Easy',
        headlineAccent: 'Womenswear.',
        description:
          'Architectural cotton poplin dresses, clean tailoring, and effortless daytime separates from Central Monrovia.',
        primaryCtaLabel: 'Visit Storefront',
        onPrimaryCta: () => onSelectVendor('vendor-too-easy'),
      },
      {
        id: 'brands-mamba-slide',
        imageUrl: HERO_SLIDES[4].imageUrl,
        imageAlt: 'Mamba Point Leatherworks crafted calfskin loafers and canvas totes',
        chapterLabel: 'Mamba Leather',
        eyebrow: 'Mamba Point Atelier',
        headline: 'Mamba Point',
        headlineAccent: 'Leatherworks.',
        description:
          'Small-batch calfskin loafers, hand-braided belts, eyewear, and structured canvas-and-leather carryalls.',
        primaryCtaLabel: 'Visit Storefront',
        onPrimaryCta: () => onSelectVendor('vendor-mamba-leather'),
      },
    ],
    [onSelectVendor]
  );

  return (
    <div id="kolo-brands">
      {headingAsPageTitle && (
        <DynamicHeroBanner slides={brandHeroSlides} headingAs="h1" />
      )}

      <section className="bg-[#071B3A] text-white border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 pb-6 border-b border-white/15">
            <div>
              <p className="text-xs font-semibold text-white/75 tracking-wide">
                Discover Local Boutiques
              </p>
              <h2 className="mt-1 font-editorial text-2xl sm:text-3xl font-bold text-white tracking-tight">
                {headingAsPageTitle ? 'Local Fashion Brands' : 'Featured Local Brands'}
              </h2>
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
              const coverUrl = VENDOR_IMAGE_MAP[vendor.id];

              return (
                <article
                  key={vendor.id}
                  className="group rounded-xl border border-white/15 bg-white/5 overflow-hidden flex flex-col justify-between hover:bg-white/10 hover:border-white/25 transition-colors"
                >
                  {headingAsPageTitle && coverUrl && (
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#002868]/30">
                      <img
                        src={coverUrl}
                        alt={vendor.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                      <div
                        aria-hidden="true"
                        className="absolute inset-0 bg-gradient-to-t from-[#071B3A]/75 via-transparent to-transparent"
                      />
                    </div>
                  )}

                  <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4">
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
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
