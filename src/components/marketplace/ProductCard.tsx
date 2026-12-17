import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { Product, Vendor } from '../../types/marketplace';
import { ProductMedia } from '../brand/ProductMedia';

interface ProductCardProps {
  product: Product;
  vendor?: Vendor;
  onSelectProduct: (productId: string) => void;
  onSelectVendor?: (vendorId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  vendor,
  onSelectProduct,
  onSelectVendor,
}) => {
  const activePrice = product.discountedPriceUsd ?? product.priceUsd;
  const hasDiscount =
    typeof product.discountedPriceUsd === 'number' &&
    product.discountedPriceUsd < product.priceUsd;

  const totalStock = product.variants.reduce((sum, v) => sum + v.stockQuantity, 0);

  const uniqueColors = useMemo(() => {
    const seen = new Set<string>();
    const list: { name: string; hex: string }[] = [];
    product.variants.forEach((v) => {
      if (v.colorHex && v.colorName && !seen.has(v.colorHex)) {
        seen.add(v.colorHex);
        list.push({ name: v.colorName, hex: v.colorHex });
      }
    });
    return list;
  }, [product.variants]);

  return (
    <article className="group flex flex-col bg-white rounded-xl border border-[#E2E8F0] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#071B3A]/8 hover:border-slate-300">
      {/* 4:5 Portrait Product Visual */}
      <button
        type="button"
        onClick={() => onSelectProduct(product.id)}
        className="aspect-[4/5] w-full bg-[#F8FAFC] overflow-hidden relative focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#002868]"
        aria-label={`View ${product.name}`}
      >
        <ProductMedia
          product={product}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="hidden sm:inline-flex absolute bottom-3 right-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-sm text-[#071B3A] text-xs font-semibold items-center gap-1 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm"
        >
          <span>View Piece</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Card Body */}
      <div className="p-3 sm:p-4 flex-1 flex flex-col justify-between gap-2.5">
        <div className="space-y-1">
          {/* Vendor name in small muted sans typography */}
          <div className="text-[11px] sm:text-xs text-slate-500 truncate">
            {vendor && onSelectVendor ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectVendor(vendor.id);
                }}
                className="font-medium text-slate-500 hover:text-[#002868] hover:underline truncate"
              >
                {vendor.name}
              </button>
            ) : (
              <span className="font-medium text-slate-500 truncate">
                {vendor?.name ?? 'KOLO Studio'}
              </span>
            )}
          </div>

          {/* Title strictly clamped to 2 lines */}
          <h3 className="font-display text-[13px] sm:text-[15px] font-semibold text-[#071B3A] leading-snug line-clamp-2">
            <button
              type="button"
              onClick={() => onSelectProduct(product.id)}
              className="text-left hover:text-[#002868] transition-colors focus-visible:outline-2 focus-visible:outline-[#002868] rounded"
            >
              {product.name}
            </button>
          </h3>

          {uniqueColors.length > 0 && (
            <div className="pt-1 flex items-center gap-1.5" aria-label="Available colours">
              {uniqueColors.map((c) => (
                <span
                  key={c.hex}
                  title={c.name}
                  className="w-2.5 h-2.5 rounded-full border border-slate-300"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
            </div>
          )}
        </div>

        {/* Clean sans-serif tabular price & availability */}
        <div className="pt-2 border-t border-[#F1F5F9] flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1">
          <div className="flex items-baseline gap-1.5 font-sans tabular-nums">
            <span className="text-sm sm:text-[15px] font-semibold text-[#071B3A]">
              ${activePrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-[11px] sm:text-xs text-slate-400 line-through">
                ${product.priceUsd.toFixed(2)}
              </span>
            )}
          </div>

          <span
            className={`text-[11px] sm:text-xs font-medium ${
              totalStock === 0
                ? 'text-slate-400'
                : hasDiscount
                ? 'text-[#BF0A30]'
                : 'text-slate-500'
            }`}
          >
            {totalStock === 0
              ? 'Out of stock'
              : hasDiscount
              ? 'Special price'
              : product.isNewArrival
              ? 'New arrival'
              : 'In stock'}
          </span>
        </div>
      </div>
    </article>
  );
};
