import React, { useState } from 'react';
import { Product } from '../../types/marketplace';

interface ProductMediaProps {
  product: Product;
  className?: string;
  compact?: boolean;
}

/**
 * Product Media Component
 * Renders the product's actual photograph with object-cover.
 * Uses a clean neutral branded fallback only when a product has no photograph or fails to load.
 */
export const ProductMedia: React.FC<ProductMediaProps> = ({
  product,
  className = '',
  compact = false,
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (product.imageUrl && !imgFailed) {
    return (
      <img
        src={product.imageUrl}
        alt={product.name}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  const accent = product.visualAccentHex || '#002868';

  if (compact) {
    return (
      <div
        className={`w-full h-full bg-[#F8FAFC] flex items-center justify-center p-2 ${className}`}
        aria-label={product.name}
      >
        {product.visualFallbackType === 'tee' ? (
          <svg viewBox="0 0 80 72" className="w-9 h-9" fill="none" aria-hidden="true">
            <path
              d="M24 10L11 16L5 30L15 35L20 26V62H60V26L65 35L75 30L69 16L56 10C53 15 47 18 40 18C33 18 27 15 24 10Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg viewBox="0 0 80 72" className="w-9 h-9" fill="none" aria-hidden="true">
            <path
              d="M22 8H58L63 64H45L40 32L35 64H17L22 8Z"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="2.5"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#F8FAFC] flex flex-col items-center justify-center p-4 sm:p-6 relative overflow-hidden ${className}`}
    >
      <div className="absolute inset-x-8 bottom-5 h-3 bg-slate-300/35 rounded-full blur-sm" />

      {product.visualFallbackType === 'tee' ? (
        <svg viewBox="0 0 220 180" className="w-32 sm:w-44 h-28 sm:h-36 relative z-10" fill="none" aria-hidden="true">
          <path
            d="M72 28L40 42L24 78L50 90L62 66V154H158V66L170 90L196 78L180 42L148 28C140 38 126 44 110 44C94 44 80 38 72 28Z"
            fill="#FFFFFF"
            stroke="#071B3A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <path
            d="M84 32C91 41 100 45 110 45C120 45 129 41 136 32"
            stroke={accent}
            strokeWidth="3"
            strokeLinecap="round"
          />
          <line x1="62" y1="142" x2="158" y2="142" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
        </svg>
      ) : product.visualFallbackType === 'trousers' ? (
        <svg viewBox="0 0 220 180" className="w-32 sm:w-44 h-28 sm:h-36 relative z-10" fill="none" aria-hidden="true">
          <path
            d="M66 22H154L166 160H122L110 82L98 160H54L66 22Z"
            fill="#FFFFFF"
            stroke="#071B3A"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
          <line x1="64" y1="36" x2="156" y2="36" stroke={accent} strokeWidth="2.5" />
          <line x1="92" y1="36" x2="84" y2="148" stroke="#CBD5E1" strokeWidth="1.5" />
          <line x1="128" y1="36" x2="136" y2="148" stroke="#CBD5E1" strokeWidth="1.5" />
        </svg>
      ) : (
        <svg viewBox="0 0 220 180" className="w-32 sm:w-40 h-28 sm:h-32 relative z-10" fill="none" aria-hidden="true">
          <rect x="52" y="34" width="116" height="112" rx="8" fill="#FFFFFF" stroke="#071B3A" strokeWidth="2.5" />
          <path d="M52 68H168" stroke="#BF0A30" strokeWidth="3" />
          <path d="M84 96H136" stroke="#002868" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M92 112H128" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      <span className="mt-2 text-[11px] font-sans font-medium tracking-wide text-slate-500 relative z-10 text-center">
        {product.fabricOrMaterial.split('·')[0].trim()}
      </span>
    </div>
  );
};
