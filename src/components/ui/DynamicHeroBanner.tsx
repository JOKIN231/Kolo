import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useHeroParallax } from '../../hooks/useDynamicScroll';

export interface DynamicHeroSlide {
  id: string;
  imageUrl: string;
  imageAlt: string;
  chapterLabel: string;
  eyebrow: string;
  headline: string;
  headlineAccent?: string;
  description: string;
  primaryCtaLabel?: string;
  onPrimaryCta?: () => void;
  secondaryCtaLabel?: string;
  onSecondaryCta?: () => void;
}

interface DynamicHeroBannerProps {
  slides: DynamicHeroSlide[];
  compact?: boolean;
  headingAs?: 'h1' | 'h2';
  autoAdvanceMs?: number;
  activeSlideId?: string;
  onSlideChange?: (slide: DynamicHeroSlide, index: number) => void;
  children?: React.ReactNode;
}

export const DynamicHeroBanner: React.FC<DynamicHeroBannerProps> = ({
  slides,
  compact = false,
  headingAs = 'h1',
  autoAdvanceMs = 5600,
  activeSlideId,
  onSlideChange,
  children,
}) => {
  const containerRef = useRef<HTMLElement | null>(null);
  const { offsetY, scale } = useHeroParallax(containerRef, compact ? 18 : 34);

  const [internalIndex, setInternalIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const externalIndex = activeSlideId
    ? slides.findIndex((s) => s.id === activeSlideId)
    : -1;
  const currentIndex =
    externalIndex >= 0
      ? externalIndex
      : internalIndex < slides.length
      ? internalIndex
      : 0;

  useEffect(() => {
    if (isPaused || slides.length <= 1 || autoAdvanceMs <= 0) return;
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const timer = window.setInterval(() => {
      const next = (currentIndex + 1) % slides.length;
      setInternalIndex(next);
      onSlideChange?.(slides[next], next);
    }, autoAdvanceMs);

    return () => window.clearInterval(timer);
  }, [isPaused, slides, currentIndex, autoAdvanceMs, onSlideChange]);

  const selectSlide = (idx: number) => {
    const safeIdx = (idx + slides.length) % slides.length;
    setInternalIndex(safeIdx);
    onSlideChange?.(slides[safeIdx], safeIdx);
  };

  const activeSlide = slides[currentIndex] ?? slides[0];
  if (!activeSlide) return null;

  const HeadingTag = headingAs;

  return (
    <section
      ref={containerRef}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative w-full overflow-hidden bg-[#071B3A] border-b border-[#071B3A]"
    >
      <div
        className={`relative flex flex-col justify-between ${
          compact
            ? 'min-h-[210px] sm:min-h-[250px]'
            : 'min-h-[340px] sm:min-h-[410px] lg:min-h-[440px]'
        }`}
      >
        {/* Scroll-Parallax + Crossfading Editorial Photography */}
        <div
          className="absolute inset-0 z-0 overflow-hidden"
          style={{
            transform: `translate3d(0, ${offsetY}px, 0) scale(${scale})`,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          {slides.map((slide, idx) => {
            const isActive = idx === currentIndex;
            const broken = failedImages[slide.id];
            return (
              <div
                key={slide.id}
                aria-hidden={!isActive}
                className={`absolute inset-0 transition-opacity duration-700 ease-out ${
                  isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
                }`}
              >
                {!broken ? (
                  <img
                    src={slide.imageUrl}
                    alt={slide.imageAlt}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [slide.id]: true }))
                    }
                    className={`w-full h-full object-cover object-center ${
                      isActive ? 'kolo-hero-active-img' : 'scale-105'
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
            className="absolute inset-0 z-20 bg-gradient-to-r from-[#071B3A]/95 via-[#071B3A]/72 to-[#071B3A]/30"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 z-20 bg-gradient-to-t from-[#071B3A]/90 via-transparent to-[#071B3A]/45"
          />
        </div>

        {/* Top Navigation Controls & Eyebrow */}
        <div
          className={`relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 ${
            compact ? 'pt-4 sm:pt-5' : 'pt-5 sm:pt-7'
          }`}
        >
          <div className="flex items-center gap-2.5 text-xs font-medium text-white/90 tracking-wide min-w-0">
            <span className="inline-block w-5 h-[2px] bg-[#BF0A30] shrink-0" aria-hidden="true" />
            <span className="truncate">{activeSlide.eyebrow}</span>
          </div>

          {slides.length > 1 && (
            <div className="flex items-center gap-2 shrink-0">
              <span className="hidden sm:inline font-sans tabular-nums text-[11px] text-white/75 mr-1">
                0{currentIndex + 1} / 0{slides.length}
              </span>
              <button
                type="button"
                onClick={() => selectSlide(currentIndex - 1)}
                aria-label="Previous hero frame"
                className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#071B3A] flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => selectSlide(currentIndex + 1)}
                aria-label="Next hero frame"
                className="w-9 h-9 rounded-full bg-white/15 backdrop-blur-md border border-white/25 text-white hover:bg-white hover:text-[#071B3A] flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>

        {/* Main Hero Editorial Headline & Action Row */}
        <div
          className={`relative z-30 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 ${
            compact ? 'py-4 sm:py-6' : 'py-6 sm:py-9'
          }`}
        >
          <div className="max-w-2xl space-y-2.5 sm:space-y-3">
            <HeadingTag
              className={`font-editorial font-bold text-white tracking-tight leading-[1.1] ${
                compact ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-3xl sm:text-4xl lg:text-[3rem]'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {activeSlide.headline}{' '}
              {activeSlide.headlineAccent && (
                <span className="italic font-semibold text-white/90">
                  {activeSlide.headlineAccent}
                </span>
              )}
            </HeadingTag>

            <p className="text-xs sm:text-sm md:text-base text-slate-200 leading-relaxed max-w-xl">
              {activeSlide.description}
            </p>

            {(activeSlide.primaryCtaLabel || activeSlide.secondaryCtaLabel || children) && (
              <div className="pt-1.5 flex flex-wrap items-center gap-2.5 sm:gap-3">
                {activeSlide.primaryCtaLabel && activeSlide.onPrimaryCta && (
                  <button
                    type="button"
                    onClick={activeSlide.onPrimaryCta}
                    className="min-h-[42px] px-5 py-2 rounded-lg bg-[#BF0A30] text-white text-xs sm:text-sm font-semibold hover:bg-[#9E0827] transition-colors shadow-lg shadow-black/20"
                  >
                    {activeSlide.primaryCtaLabel}
                  </button>
                )}

                {activeSlide.secondaryCtaLabel && activeSlide.onSecondaryCta && (
                  <button
                    type="button"
                    onClick={activeSlide.onSecondaryCta}
                    className="min-h-[42px] px-4 py-2 rounded-lg bg-white text-[#071B3A] text-xs sm:text-sm font-semibold hover:bg-slate-100 transition-colors"
                  >
                    {activeSlide.secondaryCtaLabel}
                  </button>
                )}

                {children}
              </div>
            )}
          </div>
        </div>

        {/* Bottom Chapter Selector Strip */}
        {slides.length > 1 && (
          <div className="relative z-30 border-t border-white/15 bg-[#071B3A]/75 backdrop-blur-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div
                className="flex items-center overflow-x-auto divide-x divide-white/10"
                role="tablist"
                aria-label="Hero chapters"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === currentIndex;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => selectSlide(idx)}
                      className={`relative min-h-[44px] py-2 px-3 sm:px-4 text-left whitespace-nowrap shrink-0 transition-colors ${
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
                      <span className="font-sans tabular-nums text-[10px] opacity-75 mr-1.5">
                        0{idx + 1}
                      </span>
                      <span className="text-xs font-semibold">{slide.chapterLabel}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
