import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Check, Minus, Plus, Store } from 'lucide-react';
import { DEV_PRODUCTS, DEV_VENDORS, FASHION_CATEGORIES } from '../../data/devCatalog';
import { Product } from '../../types/marketplace';
import { ProductMedia } from '../brand/ProductMedia';
import { ProductCard } from './ProductCard';

interface ProductDetailViewProps {
  product: Product;
  getQuantityInCart: (productId: string, variantId: string) => number;
  onAddToCart: (
    product: Product,
    variantId: string,
    quantity: number
  ) => { ok: boolean; reason?: string };
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
  onSelectVendor: (vendorId: string) => void;
  onOpenCart: () => void;
}

export const ProductDetailView: React.FC<ProductDetailViewProps> = ({
  product,
  getQuantityInCart,
  onAddToCart,
  onBack,
  onSelectProduct,
  onSelectVendor,
  onOpenCart,
}) => {
  const vendor = DEV_VENDORS.find((v) => v.id === product.vendorId);
  const category = FASHION_CATEGORIES.find((c) => c.id === product.categoryId);

  const firstInStockVariant =
    product.variants.find((v) => v.stockQuantity > 0) || product.variants[0];

  const [selectedVariantId, setSelectedVariantId] = useState<string>(
    firstInStockVariant?.id ?? ''
  );
  const [quantity, setQuantity] = useState(1);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(
    null
  );

  useEffect(() => {
    const initial = product.variants.find((v) => v.stockQuantity > 0) || product.variants[0];
    setSelectedVariantId(initial?.id ?? '');
    setQuantity(1);
    setFeedback(null);
  }, [product]);

  const selectedVariant = useMemo(
    () => product.variants.find((v) => v.id === selectedVariantId) || product.variants[0],
    [product, selectedVariantId]
  );

  const inCartForVariant = selectedVariant
    ? getQuantityInCart(product.id, selectedVariant.id)
    : 0;
  const variantStock = selectedVariant?.stockQuantity ?? 0;
  const remainingAddable = Math.max(0, variantStock - inCartForVariant);

  useEffect(() => {
    if (remainingAddable <= 0) {
      setQuantity(1);
    } else if (quantity > remainingAddable) {
      setQuantity(remainingAddable);
    }
  }, [remainingAddable, quantity]);

  const effectivePrice =
    selectedVariant?.priceOverrideUsd ?? product.discountedPriceUsd ?? product.priceUsd;
  const hasDiscount =
    typeof product.discountedPriceUsd === 'number' &&
    product.discountedPriceUsd < product.priceUsd;

  const relatedProducts = useMemo(() => {
    return DEV_PRODUCTS.filter(
      (p) =>
        p.id !== product.id &&
        p.isAvailable &&
        (p.categoryId === product.categoryId || p.vendorId === product.vendorId)
    ).slice(0, 3);
  }, [product]);

  const handleAdd = () => {
    if (!selectedVariant || variantStock <= 0) {
      setFeedback({ type: 'error', message: 'This variation is currently out of stock.' });
      return;
    }
    if (remainingAddable <= 0) {
      setFeedback({
        type: 'error',
        message: 'You already have the maximum available stock in your bag.',
      });
      return;
    }
    const res = onAddToCart(product, selectedVariant.id, quantity);
    if (res.ok) {
      setFeedback({
        type: 'success',
        message: `Added ${quantity} to your shopping bag.`,
      });
    } else {
      setFeedback({
        type: 'error',
        message: res.reason ?? 'Could not add item to bag.',
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      {/* Breadcrumb & Back Navigation */}
      <div className="flex items-center justify-between gap-4 pb-6">
        <button
          type="button"
          onClick={onBack}
          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#002868] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Fashion</span>
        </button>

        <div className="text-xs text-slate-500 hidden sm:flex items-center gap-2">
          <span>Fashion</span>
          <span aria-hidden="true">/</span>
          <span>{category?.name ?? 'Catalog'}</span>
          <span aria-hidden="true">/</span>
          <span className="text-[#071B3A] font-medium truncate max-w-[220px]">{product.name}</span>
        </div>
      </div>

      {/* Main Split: Gallery Left + Contiguous Purchase Module Right */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Product Gallery */}
        <div className="lg:col-span-7 lg:sticky lg:top-24">
          <div className="aspect-[4/3] w-full rounded-2xl overflow-hidden bg-[#F8FAFC] border border-[#E2E8F0]">
            <ProductMedia product={product} />
          </div>
          <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
            <span>Material: {product.fabricOrMaterial}</span>
            {selectedVariant && (
              <span className="font-sans tabular-nums">SKU: {selectedVariant.sku}</span>
            )}
          </div>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-5 space-y-6">
          <div className="space-y-2 pb-6 border-b border-[#E2E8F0]">
            {vendor && (
              <button
                type="button"
                onClick={() => onSelectVendor(vendor.id)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#002868] hover:underline"
              >
                <Store className="w-4 h-4" />
                <span>{vendor.name}</span>
              </button>
            )}

            <h1
              className="font-display text-2xl sm:text-3xl font-bold text-[#071B3A] tracking-tight"
              style={{ textWrap: 'balance' }}
            >
              {product.name}
            </h1>

            <div className="pt-2 flex items-baseline gap-3 font-sans tabular-nums">
              <span className="text-2xl font-semibold text-[#071B3A]">
                ${effectivePrice.toFixed(2)}
              </span>
              {hasDiscount && (
                <>
                  <span className="text-base text-slate-400 line-through">
                    ${product.priceUsd.toFixed(2)}
                  </span>
                  <span className="text-xs font-sans font-semibold text-[#BF0A30]">
                    Save ${(product.priceUsd - effectivePrice).toFixed(2)}
                  </span>
                </>
              )}
            </div>
          </div>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            {product.description}
          </p>

          {/* Variations (Size & Colour) */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="font-semibold text-[#071B3A]">
                {product.hasVariations ? 'Select Size & Colour' : 'Edition'}
              </span>
              <span
                className={`text-xs font-sans tabular-nums ${
                  variantStock === 0
                    ? 'text-[#BF0A30] font-semibold'
                    : variantStock <= 3
                    ? 'text-[#BF0A30]'
                    : 'text-slate-500'
                }`}
              >
                {variantStock === 0
                  ? 'Out of stock'
                  : `${variantStock} in stock${
                      inCartForVariant > 0 ? ` (${inCartForVariant} in bag)` : ''
                    }`}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {product.variants.map((variant) => {
                const isSelected = variant.id === selectedVariant?.id;
                const isOut = variant.stockQuantity <= 0;
                const label = [variant.size, variant.colorName].filter(Boolean).join(' · ') || 'Standard';

                return (
                  <button
                    key={variant.id}
                    type="button"
                    disabled={isOut}
                    onClick={() => {
                      setSelectedVariantId(variant.id);
                      setFeedback(null);
                    }}
                    className={`min-h-[46px] px-3 py-2 rounded-lg border text-left text-xs font-medium transition-colors flex items-center gap-2 ${
                      isOut
                        ? 'border-slate-200 bg-slate-50 text-slate-400 cursor-not-allowed line-through'
                        : isSelected
                        ? 'border-[#002868] bg-[#002868]/5 text-[#002868] ring-1 ring-[#002868]'
                        : 'border-[#E2E8F0] bg-white text-[#071B3A] hover:border-slate-400'
                    }`}
                  >
                    {variant.colorHex && (
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-slate-300 shrink-0"
                        style={{ backgroundColor: variant.colorHex }}
                        aria-hidden="true"
                      />
                    )}
                    <span className="truncate">{label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Quantity & Add to Bag */}
          <div className="pt-2 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex items-center rounded-lg border border-[#E2E8F0] bg-white">
                <button
                  type="button"
                  disabled={quantity <= 1 || remainingAddable <= 0}
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="min-w-[44px] min-h-[48px] flex items-center justify-center text-[#071B3A] disabled:text-slate-300"
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="w-10 text-center font-sans tabular-nums text-sm font-semibold text-[#071B3A]">
                  {remainingAddable === 0 ? 0 : quantity}
                </span>
                <button
                  type="button"
                  disabled={quantity >= remainingAddable}
                  onClick={() => setQuantity((q) => Math.min(remainingAddable, q + 1))}
                  aria-label="Increase quantity"
                  className="min-w-[44px] min-h-[48px] flex items-center justify-center text-[#071B3A] disabled:text-slate-300"
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                disabled={variantStock <= 0 || remainingAddable <= 0}
                onClick={handleAdd}
                className="flex-1 min-h-[48px] px-6 py-3 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] disabled:bg-slate-200 disabled:text-slate-500 disabled:cursor-not-allowed transition-colors"
              >
                {variantStock <= 0
                  ? 'Unavailable'
                  : remainingAddable <= 0
                  ? 'Max Stock in Bag'
                  : `Add to Bag · $${(effectivePrice * quantity).toFixed(2)}`}
              </button>
            </div>

            {feedback && (
              <div
                role="status"
                className={`p-3 rounded-lg text-sm flex items-center justify-between gap-3 ${
                  feedback.type === 'success'
                    ? 'bg-[#002868]/5 text-[#002868] border border-[#002868]/20'
                    : 'bg-[#BF0A30]/5 text-[#BF0A30] border border-[#BF0A30]/20'
                }`}
              >
                <span className="inline-flex items-center gap-2">
                  {feedback.type === 'success' && <Check className="w-4 h-4 shrink-0" />}
                  <span>{feedback.message}</span>
                </span>
                {feedback.type === 'success' && (
                  <button
                    type="button"
                    onClick={onOpenCart}
                    className="font-semibold underline underline-offset-4 whitespace-nowrap"
                  >
                    View Bag
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Vendor Storefront Card */}
          {vendor && (
            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center text-white font-display font-bold text-xs shrink-0"
                  style={{ backgroundColor: vendor.accentColor }}
                >
                  {vendor.monogram}
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#071B3A] truncate">{vendor.name}</p>
                  <p className="text-xs text-slate-500 truncate">{vendor.neighborhood}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onSelectVendor(vendor.id)}
                className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#002868] hover:border-[#002868] transition-colors whitespace-nowrap shrink-0"
              >
                Visit Store
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <div className="mt-16 pt-12 border-t border-[#E2E8F0]">
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#071B3A] mb-6">
            More from Local Fashion
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3.5 sm:gap-6">
            {relatedProducts.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                vendor={DEV_VENDORS.find((v) => v.id === item.vendorId)}
                onSelectProduct={onSelectProduct}
                onSelectVendor={onSelectVendor}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
