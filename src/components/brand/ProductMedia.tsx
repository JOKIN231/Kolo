import React, { useState } from 'react';
import { Product } from '../../types/marketplace';

interface ProductMediaProps {
  product: Product;
  className?: string;
}

/**
 * Resilient 4:3 Product Media Component
 * Renders studio photography when provided, with bespoke architectural garment previews
 * for vector-rendered catalog items and automatic fallback if an image fails to load.
 */
export const ProductMedia: React.FC<ProductMediaProps> = ({ product, className = '' }) => {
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

  // Bespoke clean architectural studio textile preview (never an unstyled broken box)
  const accent = product.visualAccentHex || '#002868';

  return (
    <div
      className={`w-full h-full bg-[#F1F5F9] flex flex-col items-center justify-center p-6 relative overflow-hidden ${className}`}
    >
      {/* Subtle architectural plinth shadow */}
      <div className="absolute inset-x-8 bottom-5 h-3 bg-slate-300/40 rounded-full blur-sm" />

      {product.visualFallbackType === 'tee' ? (
        <svg viewBox="0 0 220 180" className="w-44 h-36 relative z-10" fill="none" aria-hidden="true">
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
        <svg viewBox="0 0 220 180" className="w-44 h-36 relative z-10" fill="none" aria-hidden="true">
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
        <svg viewBox="0 0 220 180" className="w-40 h-32 relative z-10" fill="none" aria-hidden="true">
          <rect x="52" y="34" width="116" height="112" rx="8" fill="#FFFFFF" stroke="#071B3A" strokeWidth="2.5" />
          <path d="M52 68H168" stroke="#BF0A30" strokeWidth="3" />
          <path d="M84 96H136" stroke="#002868" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M92 112H128" stroke="#94A3B8" strokeWidth="2" strokeLinecap="round" />
        </svg>
      )}

      <span className="mt-2 text-[11px] font-mono tracking-wider text-slate-500 uppercase relative z-10">
        {product.fabricOrMaterial.split('·')[0].trim()}
      </span>
    </div>
  );
};
