import React from 'react';

interface KoloLogoProps {
  inverted?: boolean;
  size?: 'sm' | 'md';
}

/**
 * Temporary KOLO Logo Placeholder
 * Minimalist market-house symbol in Liberian flag colours alongside the KOLO wordmark.
 */
export const KoloLogo: React.FC<KoloLogoProps> = ({ inverted = false, size = 'md' }) => {
  const iconBox = size === 'sm' ? 'w-7 h-7' : 'w-8 h-8';
  const wordmarkSize = size === 'sm' ? 'text-lg' : 'text-xl';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <svg
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconBox} shrink-0`}
        aria-hidden="true"
      >
        <rect width="40" height="40" rx="8" fill={inverted ? '#FFFFFF' : '#002868'} />
        {/* Roofline */}
        <path
          d="M9 16.5L12 10.5H28L31 16.5"
          stroke={inverted ? '#002868' : '#FFFFFF'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Flag Red storefront awning */}
        <rect x="9" y="16.5" width="22" height="3.2" rx="1" fill="#BF0A30" />
        {/* Market-house frame */}
        <path
          d="M11 19.7V30H29V19.7"
          stroke={inverted ? '#002868' : '#FFFFFF'}
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Entry arch */}
        <path
          d="M17 30V24C17 22.343 18.343 21 20 21C21.657 21 23 22.343 23 24V30"
          stroke={inverted ? '#002868' : '#FFFFFF'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Single architectural star accent */}
        <circle cx="20" cy="7.5" r="1.4" fill={inverted ? '#002868' : '#FFFFFF'} />
      </svg>
      <span
        className={`font-display ${wordmarkSize} font-bold tracking-[0.06em] whitespace-nowrap shrink-0 ${
          inverted ? 'text-white' : 'text-[#071B3A]'
        }`}
      >
        KOLO
      </span>
    </span>
  );
};
