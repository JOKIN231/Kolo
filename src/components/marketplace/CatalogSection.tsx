import React, { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { DEV_PRODUCTS, DEV_VENDORS, FASHION_CATEGORIES } from '../../data/devCatalog';
import { FashionCategoryId } from '../../types/marketplace';
import { DynamicHeroBanner, DynamicHeroSlide } from '../ui/DynamicHeroBanner';
import { ProductCard } from './ProductCard';

export type SortOption = 'featured' | 'newest' | 'price-asc' | 'price-desc';
export type PriceRangeOption = 'all' | 'under-50' | '50-90' | '90-plus';

interface CatalogSectionProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  selectedCategory: FashionCategoryId;
  onCategoryChange: (cat: FashionCategoryId) => void;
  selectedVendorId: string;
  onVendorChange: (vendorId: string) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
  onSelectProduct: (productId: string) => void;
  onSelectVendor: (vendorId: string) => void;
}

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  selectedVendorId,
  onVendorChange,
  sortBy,
  onSortChange,
  searchInputRef,
  onSelectProduct,
  onSelectVendor,
}) => {
  const [priceRange, setPriceRange] = useState<PriceRangeOption>('all');
  const [selectedSize, setSelectedSize] = useState<string>('all');
  const [selectedColor, setSelectedColor] = useState<string>('all');
  const [filtersOpen, setFiltersOpen] = useState(false);

  const heroSlides: DynamicHeroSlide[] = useMemo(
    () => [
      {
        id: 'discover-gallery',
        imageUrl: '/src/assets/images/hero_discover_catalog_1797557217558.jpg',
        imageAlt: 'Sunlit Monrovia fashion boutique exhibiting tailored shirts, crimson dress, and leather bags',
        chapterLabel: 'Dry Season Gallery',
        eyebrow: 'Monrovia Fashion Catalog · Discover',
        headline: 'Explore Contemporary',
        headlineAccent: 'Liberian Fashion.',
        description:
          'Browse small-batch clothing, footwear, leather goods, and accessories designed across Monrovia studios.',
        primaryCtaLabel: 'View All Pieces',
        onPrimaryCta: () => {
          onCategoryChange('all');
          onSortChange('featured');
        },
        secondaryCtaLabel: 'New Arrivals',
        onSecondaryCta: () => {
          onCategoryChange('all');
          onSortChange('newest');
        },
      },
      {
        id: 'discover-womenswear',
        imageUrl: '/src/assets/images/hero_too_easy_womenswear_1797532156745.jpg',
        imageAlt: 'Architectural contemporary womenswear in cotton poplin from Broad Street studio',
        chapterLabel: "Women's Poplin",
        eyebrow: 'Broad Street Womenswear Edit',
        headline: 'Sculpted Silhouettes',
        headlineAccent: 'for Coastal Heat.',
        description:
          'High-twist cotton poplin dresses and effortless separates tailored for crisp movement all day.',
        primaryCtaLabel: "Shop Women's",
        onPrimaryCta: () => onCategoryChange('womens-clothing'),
      },
      {
        id: 'discover-leatherworks',
        imageUrl: '/src/assets/images/hero_monrovia_accessories_1797532158202.jpg',
        imageAlt: 'Handcrafted calfskin loafers, canvas tote, and geometric sunglasses',
        chapterLabel: 'Footwear & Bags',
        eyebrow: 'Mamba Point Craftsmanship',
        headline: 'Hand-Stitched Leather',
        headlineAccent: '& Heavy Canvas.',
        description:
          'Full-grain espresso penny loafers, structured bridle-leather carryalls, and coastal eyewear.',
        primaryCtaLabel: 'Shop Footwear',
        onPrimaryCta: () => onCategoryChange('shoes-footwear'),
        secondaryCtaLabel: 'Shop Bags',
        onSecondaryCta: () => onCategoryChange('bags'),
      },
      {
        id: 'discover-evening',
        imageUrl: '/src/assets/images/hero_coastal_evening_1797532155856.jpg',
        imageAlt: 'Monrovia evening tailoring and capsule pieces',
        chapterLabel: 'Evening Capsule',
        eyebrow: 'Sinkor & Congo Town Studios',
        headline: 'After-Hours Dressing',
        headlineAccent: 'with Precision.',
        description:
          'Tailored linen trousers, pearl-button shirting, and heavyweight 280gsm studio essentials.',
        primaryCtaLabel: 'Shop Collections',
        onPrimaryCta: () => onCategoryChange('fashion-collections'),
      },
    ],
    [onCategoryChange, onSortChange]
  );

  const availableSizes = useMemo(() => {
    const set = new Set<string>();
    DEV_PRODUCTS.forEach((p) => {
      p.variants.forEach((v) => {
        if (v.size && v.stockQuantity > 0) set.add(v.size);
      });
    });
    return Array.from(set);
  }, []);

  const availableColors = useMemo(() => {
    const set = new Set<string>();
    DEV_PRODUCTS.forEach((p) => {
      p.variants.forEach((v) => {
        if (v.colorName && v.stockQuantity > 0) set.add(v.colorName);
      });
    });
    return Array.from(set);
  }, []);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = DEV_PRODUCTS.filter((product) => {
      if (!product.isAvailable) return false;
      if (selectedCategory !== 'all' && product.categoryId !== selectedCategory) return false;
      if (selectedVendorId !== 'all' && product.vendorId !== selectedVendorId) return false;

      const effectivePrice = product.discountedPriceUsd ?? product.priceUsd;
      if (priceRange === 'under-50' && effectivePrice >= 50) return false;
      if (priceRange === '50-90' && (effectivePrice < 50 || effectivePrice > 90)) return false;
      if (priceRange === '90-plus' && effectivePrice <= 90) return false;

      if (
        selectedSize !== 'all' &&
        !product.variants.some((v) => v.size === selectedSize && v.stockQuantity > 0)
      ) {
        return false;
      }

      if (
        selectedColor !== 'all' &&
        !product.variants.some((v) => v.colorName === selectedColor && v.stockQuantity > 0)
      ) {
        return false;
      }

      if (q) {
        const vendorName =
          DEV_VENDORS.find((v) => v.id === product.vendorId)?.name.toLowerCase() ?? '';
        const matches =
          product.name.toLowerCase().includes(q) ||
          product.description.toLowerCase().includes(q) ||
          product.fabricOrMaterial.toLowerCase().includes(q) ||
          vendorName.includes(q);
        if (!matches) return false;
      }

      return true;
    });

    const sorted = [...list];
    if (sortBy === 'newest') {
      sorted.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'price-asc') {
      sorted.sort(
        (a, b) =>
          (a.discountedPriceUsd ?? a.priceUsd) - (b.discountedPriceUsd ?? b.priceUsd)
      );
    } else if (sortBy === 'price-desc') {
      sorted.sort(
        (a, b) =>
          (b.discountedPriceUsd ?? b.priceUsd) - (a.discountedPriceUsd ?? a.priceUsd)
      );
    } else {
      sorted.sort((a, b) => Number(b.isFeatured) - Number(a.isFeatured));
    }

    return sorted;
  }, [searchQuery, selectedCategory, selectedVendorId, priceRange, selectedSize, selectedColor, sortBy]);

  const hasActiveFilters =
    searchQuery.trim() !== '' ||
    selectedCategory !== 'all' ||
    selectedVendorId !== 'all' ||
    priceRange !== 'all' ||
    selectedSize !== 'all' ||
    selectedColor !== 'all';

  const resetAllFilters = () => {
    onSearchChange('');
    onCategoryChange('all');
    onVendorChange('all');
    setPriceRange('all');
    setSelectedSize('all');
    setSelectedColor('all');
    onSortChange('featured');
  };

  return (
    <div id="kolo-catalog">
      {/* Dedicated Image-Driven Dynamic Hero for Discover / Explore */}
      <DynamicHeroBanner slides={heroSlides} headingAs="h1" />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Search, Filter & Sort Controls */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              ref={searchInputRef}
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search clothing, footwear, or brands…"
              aria-label="Search clothing, footwear, or brands"
              className="w-full min-h-[46px] pl-10 pr-10 py-2.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-sm text-[#071B3A] placeholder:text-slate-400 focus:bg-white focus:outline-none focus:border-[#002868] focus:ring-1 focus:ring-[#002868]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search query"
                className="absolute right-2 top-1/2 -translate-y-1/2 min-w-[36px] min-h-[36px] flex items-center justify-center text-slate-400 hover:text-[#071B3A] rounded-lg"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setFiltersOpen((prev) => !prev)}
              aria-expanded={filtersOpen}
              className={`min-h-[44px] px-4 py-2 rounded-lg border text-sm font-medium inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0 ${
                filtersOpen || hasActiveFilters
                  ? 'border-[#002868] bg-[#002868]/5 text-[#002868]'
                  : 'border-[#E2E8F0] bg-white text-[#071B3A] hover:bg-slate-50'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4" />
              <span>Filters</span>
            </button>

            <label className="sr-only" htmlFor="catalog-sort">
              Sort products
            </label>
            <select
              id="catalog-sort"
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="min-h-[44px] px-3 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#071B3A] focus:outline-none focus:border-[#002868]"
            >
              <option value="featured">Featured</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Contained Horizontal Scrollable Fashion Category Pills */}
        <div
          className="w-full overflow-x-auto border-b border-[#E2E8F0] pb-3"
          role="tablist"
          aria-label="Fashion Categories"
        >
          <div className="flex items-center gap-2 w-max min-w-full">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              onClick={() => onCategoryChange('all')}
              className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                selectedCategory === 'all'
                  ? 'bg-[#002868] text-white'
                  : 'bg-[#F8FAFC] text-slate-600 border border-[#E2E8F0] hover:text-[#071B3A] hover:bg-slate-100'
              }`}
            >
              All Fashion
            </button>

            {FASHION_CATEGORIES.map((category) => (
              <button
                key={category.id}
                type="button"
                role="tab"
                aria-selected={selectedCategory === category.id}
                onClick={() => onCategoryChange(category.id)}
                className={`min-h-[42px] px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-[#002868] text-white'
                    : 'bg-[#F8FAFC] text-slate-600 border border-[#E2E8F0] hover:text-[#071B3A] hover:bg-slate-100'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>

        {/* Expandable Filter Panel */}
        {filtersOpen && (
          <div className="py-5 px-4 sm:px-6 mt-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div>
              <label htmlFor="filter-price" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Price Range (USD)
              </label>
              <select
                id="filter-price"
                value={priceRange}
                onChange={(e) => setPriceRange(e.target.value as PriceRangeOption)}
                className="w-full min-h-[42px] px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#071B3A]"
              >
                <option value="all">All Prices</option>
                <option value="under-50">Under $50</option>
                <option value="50-90">$50 – $90</option>
                <option value="90-plus">Over $90</option>
              </select>
            </div>

            <div>
              <label htmlFor="filter-vendor" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Local Brand / Studio
              </label>
              <select
                id="filter-vendor"
                value={selectedVendorId}
                onChange={(e) => onVendorChange(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#071B3A]"
              >
                <option value="all">All Brands</option>
                {DEV_VENDORS.map((vendor) => (
                  <option key={vendor.id} value={vendor.id}>
                    {vendor.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-size" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Available Size
              </label>
              <select
                id="filter-size"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#071B3A]"
              >
                <option value="all">Any Size</option>
                {availableSizes.map((size) => (
                  <option key={size} value={size}>
                    {size}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="filter-color" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Colour
              </label>
              <select
                id="filter-color"
                value={selectedColor}
                onChange={(e) => setSelectedColor(e.target.value)}
                className="w-full min-h-[42px] px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm text-[#071B3A]"
              >
                <option value="all">Any Colour</option>
                {availableColors.map((color) => (
                  <option key={color} value={color}>
                    {color}
                  </option>
                ))}
              </select>
            </div>
          </div>
        )}

        {/* Results Bar */}
        <div className="flex items-center justify-between py-4 text-xs text-slate-500">
          <span className="font-sans tabular-nums font-medium">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'item' : 'items'} shown
          </span>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="text-[#BF0A30] font-semibold hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Responsive Product Grid: 2 columns mobile, 3 medium, 4 large desktop */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-3.5 sm:gap-5 lg:gap-6">
            {filteredProducts.map((product) => {
              const vendor = DEV_VENDORS.find((v) => v.id === product.vendorId);
              return (
                <ProductCard
                  key={product.id}
                  product={product}
                  vendor={vendor}
                  onSelectProduct={onSelectProduct}
                  onSelectVendor={onSelectVendor}
                />
              );
            })}
          </div>
        ) : (
          <div className="py-16 px-6 text-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
            <h3 className="font-display text-lg font-semibold text-[#071B3A]">
              No matching fashion items found
            </h3>
            <p className="mt-2 text-sm text-slate-600 max-w-md mx-auto">
              Try clearing your search query or adjusting the active category and filters.
            </p>
            <button
              type="button"
              onClick={resetAllFilters}
              className="mt-5 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-medium hover:bg-[#071B3A] transition-colors"
            >
              Show All Fashion
            </button>
          </div>
        )}
      </section>
    </div>
  );
};
