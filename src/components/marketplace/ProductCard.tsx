import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { FASHION_CATEGORIES } from '../../data/devCatalog';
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
  const categoryName =
    FASHION_CATEGORIES.find((c) => c.id === product.categoryId)?.name ?? 'Fashion';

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
    <article className="group flex flex-col bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden transition-all duration-200 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-[#071B3A]/8 hover:border-slate-300">
      {/* Uniform 4:3 Studio Visual */}
      <button
        type="button"
        onClick={() => onSelectProduct(product.id)}
        className="aspect-[4/3] w-full bg-[#F8FAFC] overflow-hidden relative focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#002868]"
        aria-label={`View ${product.name}`}
      >
        <ProductMedia
          product={product}
          className="transition-transform duration-500 group-hover:scale-[1.03]"
        />
        <span
          aria-hidden="true"
          className="absolute bottom-3 right-3 px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-sm text-[#071B3A] text-xs font-semibold inline-flex items-center gap-1.5 opacity-0 translate-y-1 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 shadow-sm"
        >
          <span>View Piece</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </span>
      </button>

      {/* Clean consistent metadata & pricing */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div className="space-y-1.5">
          {/* Unboxed metadata line — zero pills */}
          <div className="flex items-center gap-1.5 text-xs text-slate-500 truncate">
            {vendor && onSelectVendor ? (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectVendor(vendor.id);
                }}
                className="font-semibold text-[#002868] hover:underline truncate"
              >
                {vendor.name}
              </button>
            ) : (
              <span className="font-semibold text-[#002868] truncate">
                {vendor?.name ?? 'KOLO Studio'}
              </span>
            )}
            <span aria-hidden="true">·</span>
            <span className="truncate">{categoryName}</span>
          </div>

          <h3 className="font-display text-base font-bold text-[#071B3A] leading-snug line-clamp-2">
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
                  className="w-3 h-3 rounded-full border border-slate-300"
                  style={{ backgroundColor: c.hex }}
                />
              ))}
              <span className="text-[11px] text-slate-400 ml-1">
                {uniqueColors.length} {uniqueColors.length === 1 ? 'colour' : 'colours'}
              </span>
            </div>
          )}
        </div>

        <div className="pt-3 border-t border-[#F1F5F9] flex items-baseline justify-between gap-3">
          <div className="flex items-baseline gap-2 font-mono tabular-nums">
            <span className="text-base font-semibold text-[#071B3A]">
              ${activePrice.toFixed(2)}
            </span>
            {hasDiscount && (
              <span className="text-xs text-slate-400 line-through">
                ${product.priceUsd.toFixed(2)}
              </span>
            )}
          </div>

          <span
            className={`text-xs font-medium ${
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
