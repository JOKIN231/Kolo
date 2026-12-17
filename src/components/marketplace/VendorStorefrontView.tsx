import React, { useMemo, useState } from 'react';
import { ArrowLeft, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { DEV_PRODUCTS, FASHION_CATEGORIES } from '../../data/devCatalog';
import { FashionCategoryId, Vendor } from '../../types/marketplace';
import { ProductCard } from './ProductCard';

interface VendorStorefrontViewProps {
  vendor: Vendor;
  onBack: () => void;
  onSelectProduct: (productId: string) => void;
}

export const VendorStorefrontView: React.FC<VendorStorefrontViewProps> = ({
  vendor,
  onBack,
  onSelectProduct,
}) => {
  const [activeCategory, setActiveCategory] = useState<FashionCategoryId>('all');

  const vendorProducts = useMemo(() => {
    return DEV_PRODUCTS.filter(
      (p) =>
        p.vendorId === vendor.id &&
        p.isAvailable &&
        (activeCategory === 'all' || p.categoryId === activeCategory)
    );
  }, [vendor.id, activeCategory]);

  const vendorCategories = useMemo(() => {
    return FASHION_CATEGORIES.filter((c) => vendor.categories.includes(c.id));
  }, [vendor.categories]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10">
      <button
        type="button"
        onClick={onBack}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#002868] transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Marketplace</span>
      </button>

      {/* Storefront Header Card (Part of KOLO's unified visual language) */}
      <section className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 sm:p-8">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex items-start gap-4 sm:gap-5">
            <div
              className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl flex items-center justify-center text-white font-display font-bold text-lg tracking-wider shrink-0"
              style={{ backgroundColor: vendor.accentColor }}
            >
              {vendor.monogram}
            </div>
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
                <span className="font-medium text-[#002868]">Local Fashion Studio</span>
                <span aria-hidden="true">·</span>
                <span>{vendor.city}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#071B3A]">
                {vendor.name}
              </h1>
              <p className="text-sm sm:text-base text-slate-600 max-w-2xl leading-relaxed">
                {vendor.description}
              </p>
            </div>
          </div>

          {/* Approved public business info */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 text-xs text-slate-600 lg:min-w-[260px] pt-4 lg:pt-0 border-t lg:border-t-0 lg:border-l border-[#E2E8F0] lg:pl-6">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-[#BF0A30] shrink-0" />
              <span>{vendor.neighborhood}, {vendor.city}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-[#002868] shrink-0" />
              <span>{vendor.openingHours}</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-[#002868] shrink-0" />
              <span>{vendor.publicPhone}</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#002868] shrink-0" />
              <span>{vendor.publicEmail}</span>
            </div>
          </div>
        </div>
      </section>

      {/* Store Categories */}
      <div className="w-full overflow-x-auto py-5 border-b border-[#E2E8F0]">
        <div className="flex items-center gap-2 w-max min-w-full">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
              activeCategory === 'all'
                ? 'bg-[#002868] text-white'
                : 'bg-[#F8FAFC] text-slate-600 border border-[#E2E8F0] hover:text-[#071B3A]'
            }`}
          >
            All Store Items
          </button>
          {vendorCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                activeCategory === cat.id
                  ? 'bg-[#002868] text-white'
                  : 'bg-[#F8FAFC] text-slate-600 border border-[#E2E8F0] hover:text-[#071B3A]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* Store Products */}
      <div className="mt-8">
        {vendorProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
            {vendorProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                vendor={vendor}
                onSelectProduct={onSelectProduct}
              />
            ))}
          </div>
        ) : (
          <div className="py-12 text-center rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <p className="text-sm text-slate-600">No items listed in this category yet.</p>
          </div>
        )}
      </div>
    </div>
  );
};
