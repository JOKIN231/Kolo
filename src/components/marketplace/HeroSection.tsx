import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { HERO_SLIDES } from '../../data/devCatalog';

interface HeroSectionProps {
  customerFirstName?: string;
  onSelectBrand: (vendorId: string) => void;
  onShopNow: () => void;
  onBrandsClick: () => void;
  onOpenGuide: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  customerFirstName,
  onSelectBrand,
  onShopNow,
  onBrandsClick,
  onOpenGuide,
}) => {
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (isPaused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const currentSlide = HERO_SLIDES[slideIndex];

  const greeting = customerFirstName
    ? `Welcome back, ${customerFirstName}`
    : 'Liberia’s Local Fashion Flagship · Monrovia';

  const goPrevSlide = () => {
    setSlideIndex((prev) => (prev - 1 + HERO_SLIDES.length) % HERO_SLIDES.length);
  };

  const goNextSlide = () => {
    setSlideIndex((prev) => (prev + 1) % HERO_SLIDES.length);
  };

  const secondaryButtonLabel = currentSlide.vendorId
    ? currentSlide.id === 'slide-accessories'
      ? 'Shop Footwear & Bags'
      : `Shop ${currentSlide.title}`
    : 'Explore Local Brands';

  return (
    <section
      className="relative w-full overflow-hidden bg-[#071B3A] border-b border-[#071B3A]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Sized so mobile screens keep hero CTAs & chapter strip cleanly visible above bottom nav */}
      <div className="relative min-h-[450px] sm:min-h-[500px] lg:min-h-[560px] flex flex-col justify-between">
        {/* Background Slides */}
        <div className="absolute inset-0 z-0">
          {HERO_SLIDES.map((slide, idx) => {
            const isActive = idx === slideIndex;
            const imgBroken = failedSlides[slide.id];
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {!imgBroken ? (
                  <img
                    src={slide.imageUrl}
                    alt={`${slide.title} — ${slide.subtitle}`}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className={`w-full h-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                      isActive ? 'scale-100' : 'scale-105'
                    }`}
                  />
                ) : (
                  <div className="w-full h-full bg-[#071B3A]" />
                )}
              </div>
            );
          })}

          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-gradient-to-r from-[#071B3A]/90 via-[#071B3A]/55 to-[#071B3A]/20"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-gradient-to-t from-[#071B3A]/90 via-transparent to-[#071B3A]/35"
          />
        </div>

        {/* Top Slide Controls & Editorial Eyebrow */}
        <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-5 sm:pt-7 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white/90 tracking-wide">
            <span className="inline-block w-5 h-[2px] bg-[#BF0A30]" aria-hidden="true" />
            <span className="truncate">{greeting}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goPrevSlide}
              aria-label="Previous lookbook photo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#071B3A] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNextSlide}
              aria-label="Next lookbook photo"
              className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#071B3A] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center-Left Hero Focal Copy & CTA Arrangement */}
        <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 sm:py-9">
          <div className="max-w-2xl space-y-3.5 sm:space-y-4">
            <p className="text-xs sm:text-sm font-medium text-white/85 tracking-wide tabular-nums">
              {currentSlide.title} · Look {slideIndex + 1} of {HERO_SLIDES.length}
            </p>

            <h1
              className="font-editorial text-3xl sm:text-5xl lg:text-[3.5rem] font-bold text-white leading-[1.08] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Tailored in Monrovia.{' '}
              <span className="italic font-semibold text-white/95">
                Designed to stand apart.
              </span>
            </h1>

            <p className="text-sm sm:text-base text-slate-200 leading-relaxed max-w-xl">
              {currentSlide.subtitle}. Discover clothing, handcrafted footwear, bags, and accessories from local Liberian fashion studios.
            </p>

            <div className="pt-1.5 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
                <button
                  type="button"
                  onClick={onShopNow}
                  className="min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 py-2.5 rounded-lg bg-[#BF0A30] text-white text-sm font-semibold inline-flex items-center gap-2 hover:bg-[#9E0827] transition-colors shadow-lg shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    currentSlide.vendorId
                      ? onSelectBrand(currentSlide.vendorId)
                      : onBrandsClick()
                  }
                  className="min-h-[44px] sm:min-h-[46px] px-4 sm:px-5 py-2.5 rounded-lg bg-white text-[#071B3A] text-sm font-semibold hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {secondaryButtonLabel}
                </button>
              </div>

              <div>
                <button
                  type="button"
                  onClick={onOpenGuide}
                  className="inline-flex items-center py-1.5 text-xs sm:text-sm font-medium text-white/90 hover:text-white underline underline-offset-4 decoration-white/60 hover:decoration-white transition-colors focus-visible:outline-2 focus-visible:outline-white rounded"
                >
                  Shopping Guide
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Interactive 6-Chapter Lookbook Selector Strip */}
        <div className="relative z-30 border-t border-white/15 bg-[#071B3A]/75 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div
              className="grid grid-cols-3 sm:grid-cols-6 divide-x divide-white/10"
              role="tablist"
              aria-label="Featured Lookbook Chapters"
            >
              {HERO_SLIDES.map((slide, idx) => {
                const isActive = idx === slideIndex;
                return (
                  <button
                    key={slide.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSlideIndex(idx)}
                    className={`group relative min-h-[48px] py-2 sm:py-2.5 px-2 sm:px-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-white ${
                      isActive
                        ? 'bg-white/10 text-white'
                        : 'text-white/65 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-0 left-0 right-0 h-[2px] transition-colors ${
                        isActive ? 'bg-[#BF0A30]' : 'bg-transparent'
                      }`}
                    />
                    <span className="block font-sans tabular-nums text-[10px] font-medium opacity-75">
                      0{idx + 1}
                    </span>
                    <span className="block text-[11px] sm:text-xs font-semibold whitespace-nowrap mt-0.5">
                      {slide.shortLabel}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
