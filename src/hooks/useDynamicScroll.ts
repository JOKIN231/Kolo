import { RefObject, useEffect, useState } from 'react';

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Computes a smooth compositor-only translate3d / scale factor for Discover & Brands hero backdrops.
 */
export function useHeroParallax(
  ref: RefObject<HTMLElement | null>,
  maxShiftPx = 34
) {
  const [parallax, setParallax] = useState({ offsetY: 0, scale: 1 });

  useEffect(() => {
    if (typeof window === 'undefined' || prefersReducedMotion()) {
      return;
    }

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const el = ref.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportH = window.innerHeight || 800;

      const raw = (viewportH * 0.35 - rect.top) / Math.max(1, rect.height + viewportH * 0.35);
      const clamped = Math.max(-0.5, Math.min(1, raw));
      const offsetY = Math.round(clamped * maxShiftPx * 10) / 10;
      const scale = 1 + Math.max(0, clamped) * 0.045;

      setParallax((prev) =>
        Math.abs(prev.offsetY - offsetY) < 0.25 ? prev : { offsetY, scale }
      );
    };

    const onScroll = () => {
      if (rafId) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [ref, maxShiftPx]);

  return parallax;
}
