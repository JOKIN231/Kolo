import React, { useEffect, useState } from 'react';
import { ArrowRight, ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { HERO_SLIDES } from '../../data/devCatalog';

interface HeroSectionProps {
  customerFirstName?: string;
  onSelectBrand: (vendorId: string) => void;
  onBrowseAll: () => void;
  onBrandsClick: () => void;
  onOpenGuide: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  customerFirstName,
  onSelectBrand,
  onBrowseAll,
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

  return (
    <section
      className="relative w-full overflow-hidden bg-[#071B3A] border-b border-[#071B3A]"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Full-Bleed Rotating Lookbook Canvas */}
      <div className="relative min-h-[540px] sm:min-h-[600px] lg:min-h-[660px] flex flex-col justify-between">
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

          {/* Multi-layered editorial contrast scrims for legible luxury typography */}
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
        <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs sm:text-sm font-medium text-white/90 tracking-wide">
            <span className="inline-block w-6 h-[2px] bg-[#BF0A30]" aria-hidden="true" />
            <span>{greeting}</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={goPrevSlide}
              aria-label="Previous lookbook photo"
              className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#071B3A] flex items-center justify-center transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={goNextSlide}
              aria-label="Next lookbook photo"
              className="w-11 h-11 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#071B3A] flex items-center justify-center transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Center-Left Hero Focal Copy & CTAs */}
        <div className="relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
          <div className="max-w-2xl space-y-5">
            <p className="text-xs sm:text-sm font-medium text-white/85 tracking-wide">
              {currentSlide.title} · Look {slideIndex + 1} of {HERO_SLIDES.length}
            </p>

            <h1
              className="font-editorial text-4xl sm:text-5xl lg:text-[3.75rem] font-bold text-white leading-[1.06] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              Tailored in Monrovia.{' '}
              <span className="italic font-semibold text-white/95">
                Designed to stand apart.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {currentSlide.subtitle}. Discover curated clothing, handcrafted leather footwear, bags, and accessories from verified Liberian fashion houses.
            </p>

            <div className="pt-3 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onBrowseAll}
                className="min-h-[48px] px-6 py-3 rounded-lg bg-[#BF0A30] text-white text-sm font-semibold inline-flex items-center gap-2.5 hover:bg-[#9E0827] transition-colors shadow-lg shadow-black/20 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              {currentSlide.vendorId ? (
                <button
                  type="button"
                  onClick={() => onSelectBrand(currentSlide.vendorId!)}
                  className="min-h-[48px] px-5 py-3 rounded-lg bg-white text-[#071B3A] text-sm font-semibold hover:bg-slate-100 transition-colors"
                >
                  Shop {currentSlide.title}
                </button>
              ) : (
                <button
                  type="button"
                  onClick={onBrandsClick}
                  className="min-h-[48px] px-5 py-3 rounded-lg bg-white text-[#071B3A] text-sm font-semibold hover:bg-slate-100 transition-colors"
                >
                  Explore Local Brands
                </button>
              )}

              <button
                type="button"
                onClick={onOpenGuide}
                className="min-h-[48px] px-4 py-3 rounded-lg border border-white/30 bg-white/10 backdrop-blur-sm text-white text-sm font-medium inline-flex items-center gap-2 hover:bg-white/20 transition-colors"
              >
                <Compass className="w-4 h-4" />
                <span>Shopping Guide</span>
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Interactive 6-Chapter Lookbook Selector Strip */}
        <div className="relative z-30 border-t border-white/15 bg-[#071B3A]/65 backdrop-blur-md">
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
                    className={`group relative py-3.5 px-3 text-left transition-colors focus-visible:outline-2 focus-visible:outline-white ${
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
                    <span className="block font-mono text-[10px] tracking-wider opacity-75">
                      0{idx + 1}
                    </span>
                    <span className="block text-xs font-semibold truncate mt-0.5">
                      {slide.title}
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
