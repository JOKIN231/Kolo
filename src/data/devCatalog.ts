import {
  FashionCategory,
  MarketConfig,
  PaymentProviderOption,
  Product,
  Vendor,
} from '../types/marketplace';

/**
 * Modular Market Registry
 * Only the Fashion market is active at launch in Monrovia.
 * Food and Medicine are future expansion possibilities marked Coming Soon.
 */
export const MARKETS: MarketConfig[] = [
  {
    id: 'fashion',
    name: 'Fashion',
    slug: 'fashion',
    isActive: true,
    launchCity: 'Monrovia',
    description: 'Liberian clothing, footwear, bags, and accessories.',
  },
];

export const FASHION_CATEGORIES: FashionCategory[] = [
  {
    id: 'mens-clothing',
    marketId: 'fashion',
    name: "Men's Clothing",
    slug: 'mens-clothing',
    description: 'Tailored shirts, trousers, and breathable coastal menswear.',
    sortOrder: 1,
  },
  {
    id: 'womens-clothing',
    marketId: 'fashion',
    name: "Women's Clothing",
    slug: 'womens-clothing',
    description: 'Structured dresses, separates, and modern occasionwear.',
    sortOrder: 2,
  },
  {
    id: 'unisex-clothing',
    marketId: 'fashion',
    name: 'Unisex Clothing',
    slug: 'unisex-clothing',
    description: 'Heavyweight cotton essentials and relaxed studio cuts.',
    sortOrder: 3,
  },
  {
    id: 'shoes-footwear',
    marketId: 'fashion',
    name: 'Shoes & Footwear',
    slug: 'shoes-footwear',
    description: 'Handcrafted leather loafers, sandals, and everyday footwear.',
    sortOrder: 4,
  },
  {
    id: 'bags',
    marketId: 'fashion',
    name: 'Bags',
    slug: 'bags',
    description: 'Canvas totes, weekender carryalls, and structured leather bags.',
    sortOrder: 5,
  },
  {
    id: 'accessories',
    marketId: 'fashion',
    name: 'Accessories',
    slug: 'accessories',
    description: 'Eyewear, woven leather belts, and refined finishing pieces.',
    sortOrder: 6,
  },
  {
    id: 'fashion-collections',
    marketId: 'fashion',
    name: 'Fashion Collections',
    slug: 'fashion-collections',
    description: 'Curated seasonal capsules from Monrovia studios.',
    sortOrder: 7,
  },
];

export interface HeroSlide {
  id: string;
  imageUrl: string;
  title: string;
  subtitle: string;
  vendorId?: string;
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-monrovia-capsule',
    imageUrl: '/src/assets/images/hero_monrovia_fashion_1797531267907.jpg',
    title: 'Monrovia Dry Season Edit',
    subtitle: 'Tailored cotton-linen & structured silhouettes',
  },
  {
    id: 'slide-zig-customized',
    imageUrl: '/src/assets/images/hero_zig_customized_1797532157229.jpg',
    title: 'Zig Customized',
    subtitle: 'Bespoke Monrovia tailoring & breathable suiting',
    vendorId: 'vendor-zig-customized',
  },
  {
    id: 'slide-big-drip',
    imageUrl: '/src/assets/images/hero_big_drip_streetwear_1797532155105.jpg',
    title: 'Big Drip',
    subtitle: 'Heavyweight coastal streetwear & studio sets',
    vendorId: 'vendor-big-drip',
  },
  {
    id: 'slide-too-easy',
    imageUrl: '/src/assets/images/hero_too_easy_womenswear_1797532156745.jpg',
    title: 'Too Easy',
    subtitle: 'Architectural womenswear & everyday statement dresses',
    vendorId: 'vendor-too-easy',
  },
  {
    id: 'slide-accessories',
    imageUrl: '/src/assets/images/hero_monrovia_accessories_1797532158202.jpg',
    title: 'Footwear, Bags & Accessories',
    subtitle: 'Small-batch calfskin loafers, canvas totes & eyewear',
    vendorId: 'vendor-mamba-leather',
  },
  {
    id: 'slide-coastal-evening',
    imageUrl: '/src/assets/images/hero_coastal_evening_1797532155856.jpg',
    title: 'Coastal Evening Looks',
    subtitle: 'Curated pieces from local Liberian designers',
  },
];

/**
 * Phase 1 Development Data — Sample Monrovia Fashion Vendors
 * Used strictly for frontend validation until Phase 2 Supabase connection.
 */
export const DEV_VENDORS: Vendor[] = [
  {
    id: 'vendor-zig-customized',
    marketId: 'fashion',
    name: 'Zig Customized',
    slug: 'zig-customized',
    monogram: 'ZC',
    accentColor: '#002868',
    neighborhood: '12th Street, Sinkor',
    city: 'Monrovia',
    description:
      'Bespoke tailored menswear, custom cotton-linen shirting, and crisp resort trousers cut in Monrovia.',
    publicPhone: '+231 77 000 0101 (Sample)',
    publicEmail: 'zig-sample@kolo.lr',
    openingHours: 'Mon–Sat · 9:00 AM – 6:00 PM',
    status: 'approved',
    featured: true,
    categories: ['mens-clothing', 'fashion-collections'],
  },
  {
    id: 'vendor-big-drip',
    marketId: 'fashion',
    name: 'Big Drip',
    slug: 'big-drip',
    monogram: 'BD',
    accentColor: '#BF0A30',
    neighborhood: 'Tubman Blvd, Congo Town',
    city: 'Monrovia',
    description:
      'Modern Liberian streetwear studio known for 280gsm boxy cotton tees, overshirts, and relaxed unisex silhouettes.',
    publicPhone: '+231 77 000 0102 (Sample)',
    publicEmail: 'bigdrip-sample@kolo.lr',
    openingHours: 'Mon–Sat · 10:00 AM – 7:00 PM',
    status: 'approved',
    featured: true,
    categories: ['unisex-clothing', 'mens-clothing', 'accessories'],
  },
  {
    id: 'vendor-too-easy',
    marketId: 'fashion',
    name: 'Too Easy',
    slug: 'too-easy',
    monogram: 'TE',
    accentColor: '#071B3A',
    neighborhood: 'Broad Street, Central Monrovia',
    city: 'Monrovia',
    description:
      'Effortless contemporary womenswear featuring crisp cotton poplin dresses, clean tailoring, and breathable daytime separates.',
    publicPhone: '+231 77 000 0103 (Sample)',
    publicEmail: 'tooeasy-sample@kolo.lr',
    openingHours: 'Mon–Sat · 9:30 AM – 6:30 PM',
    status: 'approved',
    featured: true,
    categories: ['womens-clothing', 'fashion-collections'],
  },
  {
    id: 'vendor-mamba-leather',
    marketId: 'fashion',
    name: 'Mamba Point Leatherworks',
    slug: 'mamba-point-leatherworks',
    monogram: 'MP',
    accentColor: '#1E3A5F',
    neighborhood: 'Mamba Point',
    city: 'Monrovia',
    description:
      'Small-batch calfskin footwear, woven leather belts, eyewear, and structured canvas-and-leather carryalls.',
    publicPhone: '+231 77 000 0104 (Sample)',
    publicEmail: 'leather-sample@kolo.lr',
    openingHours: 'Tue–Sat · 10:00 AM – 6:00 PM',
    status: 'approved',
    featured: true,
    categories: ['shoes-footwear', 'bags', 'accessories'],
  },
];

/**
 * Phase 1 Development Data — Sample Fashion Products
 */
export const DEV_PRODUCTS: Product[] = [
  {
    id: 'prod-tubman-linen-shirt',
    marketId: 'fashion',
    vendorId: 'vendor-zig-customized',
    categoryId: 'mens-clothing',
    name: 'Tubman Boulevard Tailored Linen Shirt',
    slug: 'tubman-boulevard-tailored-linen-shirt',
    description:
      'Cut from breathable cotton-linen in deep indigo navy. Designed by Zig Customized with a structured collar, mother-of-pearl buttons, and clean single-needle tailoring suited for warm Monrovia afternoons.',
    fabricOrMaterial: '65% Linen · 35% Combed Cotton',
    priceUsd: 58,
    discountedPriceUsd: 49,
    imageUrl: '/src/assets/images/product_navy_linen_shirt_1797531269274.jpg',
    visualFallbackType: 'shirt',
    visualAccentHex: '#002868',
    hasVariations: true,
    variants: [
      { id: 'v-shirt-s-navy', size: 'S', colorName: 'Deep Navy', colorHex: '#071B3A', sku: 'ZIG-SH-S-NVY', stockQuantity: 4 },
      { id: 'v-shirt-m-navy', size: 'M', colorName: 'Deep Navy', colorHex: '#071B3A', sku: 'ZIG-SH-M-NVY', stockQuantity: 7 },
      { id: 'v-shirt-l-navy', size: 'L', colorName: 'Deep Navy', colorHex: '#071B3A', sku: 'ZIG-SH-L-NVY', stockQuantity: 5 },
      { id: 'v-shirt-xl-navy', size: 'XL', colorName: 'Deep Navy', colorHex: '#071B3A', sku: 'ZIG-SH-XL-NVY', stockQuantity: 0 },
      { id: 'v-shirt-m-white', size: 'M', colorName: 'Chalk White', colorHex: '#F8FAFC', sku: 'ZIG-SH-M-WHT', stockQuantity: 3 },
      { id: 'v-shirt-l-white', size: 'L', colorName: 'Chalk White', colorHex: '#F8FAFC', sku: 'ZIG-SH-L-WHT', stockQuantity: 6 },
    ],
    stockQuantity: 25,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: true,
    isPopular: true,
    createdAt: '2026-12-10T09:00:00Z',
    updatedAt: '2026-12-15T14:20:00Z',
  },
  {
    id: 'prod-broad-poplin-dress',
    marketId: 'fashion',
    vendorId: 'vendor-too-easy',
    categoryId: 'womens-clothing',
    name: 'Broad Street Pleated Poplin Midi Dress',
    slug: 'broad-street-pleated-poplin-midi-dress',
    description:
      'Architectural short-sleeve midi dress crafted by Too Easy from crisp crimson cotton poplin. Features a sculpted princess-seam bodice, concealed side zip, and deep box pleats that hold clean movement all day.',
    fabricOrMaterial: '100% High-Twist Cotton Poplin',
    priceUsd: 92,
    imageUrl: '/src/assets/images/product_crimson_midi_dress_1797531269638.jpg',
    visualFallbackType: 'dress',
    visualAccentHex: '#BF0A30',
    hasVariations: true,
    variants: [
      { id: 'v-dress-xs-red', size: 'XS', colorName: 'Flag Crimson', colorHex: '#BF0A30', sku: 'TE-DR-XS-RED', stockQuantity: 2 },
      { id: 'v-dress-s-red', size: 'S', colorName: 'Flag Crimson', colorHex: '#BF0A30', sku: 'TE-DR-S-RED', stockQuantity: 5 },
      { id: 'v-dress-m-red', size: 'M', colorName: 'Flag Crimson', colorHex: '#BF0A30', sku: 'TE-DR-M-RED', stockQuantity: 4 },
      { id: 'v-dress-l-red', size: 'L', colorName: 'Flag Crimson', colorHex: '#BF0A30', sku: 'TE-DR-L-RED', stockQuantity: 0 },
      { id: 'v-dress-m-navy', size: 'M', colorName: 'Midnight Blue', colorHex: '#002868', sku: 'TE-DR-M-NVY', stockQuantity: 3 },
    ],
    stockQuantity: 14,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: true,
    isPopular: true,
    createdAt: '2026-12-12T10:30:00Z',
    updatedAt: '2026-12-16T09:15:00Z',
  },
  {
    id: 'prod-mamba-penny-loafers',
    marketId: 'fashion',
    vendorId: 'vendor-mamba-leather',
    categoryId: 'shoes-footwear',
    name: 'Mamba Point Hand-Stitched Penny Loafers',
    slug: 'mamba-point-hand-stitched-penny-loafers',
    description:
      'Full-grain espresso calfskin loafers built on a breathable leather-lined insole with a stacked heel and rubberized traction sole suited for city streets.',
    fabricOrMaterial: 'Full-Grain Calfskin · Stacked Leather Heel',
    priceUsd: 115,
    discountedPriceUsd: 98,
    imageUrl: '/src/assets/images/product_leather_loafers_1797531270111.jpg',
    visualFallbackType: 'footwear',
    visualAccentHex: '#4A3428',
    hasVariations: true,
    variants: [
      { id: 'v-shoe-41-esp', size: 'EU 41', colorName: 'Espresso', colorHex: '#3E2723', sku: 'MPL-LF-41-ESP', stockQuantity: 3 },
      { id: 'v-shoe-42-esp', size: 'EU 42', colorName: 'Espresso', colorHex: '#3E2723', sku: 'MPL-LF-42-ESP', stockQuantity: 4 },
      { id: 'v-shoe-43-esp', size: 'EU 43', colorName: 'Espresso', colorHex: '#3E2723', sku: 'MPL-LF-43-ESP', stockQuantity: 2 },
      { id: 'v-shoe-44-esp', size: 'EU 44', colorName: 'Espresso', colorHex: '#3E2723', sku: 'MPL-LF-44-ESP', stockQuantity: 1 },
    ],
    stockQuantity: 10,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: false,
    isPopular: true,
    createdAt: '2026-12-03T11:00:00Z',
    updatedAt: '2026-12-14T16:40:00Z',
  },
  {
    id: 'prod-harbor-canvas-tote',
    marketId: 'fashion',
    vendorId: 'vendor-mamba-leather',
    categoryId: 'bags',
    name: 'Freeport Heavy Canvas & Saddle Leather Tote',
    slug: 'freeport-heavy-canvas-saddle-leather-tote',
    description:
      'Structured 18oz unbleached cotton canvas everyday tote anchored with deep navy vegetable-tanned leather straps and solid brass rivets. Fits a 15-inch laptop and daily essentials without losing shape.',
    fabricOrMaterial: '18oz Cotton Duck Canvas · Bridle Leather',
    priceUsd: 68,
    imageUrl: '/src/assets/images/product_canvas_tote_1797531271598.jpg',
    visualFallbackType: 'bag',
    visualAccentHex: '#002868',
    hasVariations: false,
    variants: [
      { id: 'v-bag-one-nat', colorName: 'Natural & Navy', colorHex: '#002868', sku: 'MPL-BG-ONE-NAT', stockQuantity: 9 },
    ],
    stockQuantity: 9,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: true,
    isPopular: false,
    createdAt: '2026-12-14T08:45:00Z',
    updatedAt: '2026-12-16T11:00:00Z',
  },
  {
    id: 'prod-atlantic-eyewear-belt-set',
    marketId: 'fashion',
    vendorId: 'vendor-mamba-leather',
    categoryId: 'accessories',
    name: 'Cape Mesurado Acetate Sunglasses & Braided Belt',
    slug: 'cape-mesurado-acetate-sunglasses-braided-belt',
    description:
      'Geometric dark tortoise UV400 acetate frames paired with a hand-braided navy calfskin belt featuring a brushed stainless steel buckle.',
    fabricOrMaterial: 'Cellulose Acetate · Braided Calfskin',
    priceUsd: 54,
    discountedPriceUsd: 46,
    imageUrl: '/src/assets/images/product_minimal_accessories_1797531269900.jpg',
    visualFallbackType: 'accessories',
    visualAccentHex: '#071B3A',
    hasVariations: true,
    variants: [
      { id: 'v-acc-m-tort', size: '32–34"', colorName: 'Tortoise & Navy', colorHex: '#002868', sku: 'MPL-AC-M-TNT', stockQuantity: 6 },
      { id: 'v-acc-l-tort', size: '36–38"', colorName: 'Tortoise & Navy', colorHex: '#002868', sku: 'MPL-AC-L-TNT', stockQuantity: 4 },
    ],
    stockQuantity: 10,
    isAvailable: true,
    isFeatured: false,
    isNewArrival: true,
    isPopular: true,
    createdAt: '2026-12-11T12:00:00Z',
    updatedAt: '2026-12-15T10:15:00Z',
  },
  {
    id: 'prod-big-drip-heavy-tee',
    marketId: 'fashion',
    vendorId: 'vendor-big-drip',
    categoryId: 'unisex-clothing',
    name: 'Big Drip 280gsm Boxy Coastal Tee',
    slug: 'big-drip-280gsm-boxy-coastal-tee',
    description:
      'Signature Big Drip relaxed-shoulder tee knitted from dense 280gsm ring-spun cotton jersey with a high ribbed collar that holds crisp structure wash after wash.',
    fabricOrMaterial: '100% Combed Ring-Spun Cotton (280gsm)',
    priceUsd: 34,
    visualFallbackType: 'tee',
    visualAccentHex: '#BF0A30',
    hasVariations: true,
    variants: [
      { id: 'v-tee-s-white', size: 'S', colorName: 'Optic White', colorHex: '#FFFFFF', sku: 'BD-TE-S-WHT', stockQuantity: 8 },
      { id: 'v-tee-m-white', size: 'M', colorName: 'Optic White', colorHex: '#FFFFFF', sku: 'BD-TE-M-WHT', stockQuantity: 11 },
      { id: 'v-tee-l-white', size: 'L', colorName: 'Optic White', colorHex: '#FFFFFF', sku: 'BD-TE-L-WHT', stockQuantity: 6 },
      { id: 'v-tee-m-navy', size: 'M', colorName: 'Liberian Blue', colorHex: '#002868', sku: 'BD-TE-M-NVY', stockQuantity: 5 },
      { id: 'v-tee-l-red', size: 'L', colorName: 'Flag Red', colorHex: '#BF0A30', sku: 'BD-TE-L-RED', stockQuantity: 4 },
    ],
    stockQuantity: 34,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: true,
    isPopular: true,
    createdAt: '2026-12-09T14:00:00Z',
    updatedAt: '2026-12-16T08:00:00Z',
  },
  {
    id: 'prod-zig-capsule-trousers',
    marketId: 'fashion',
    vendorId: 'vendor-zig-customized',
    categoryId: 'fashion-collections',
    name: 'Zig Customized Pleated Linen Trousers',
    slug: 'zig-customized-pleated-linen-trousers',
    description:
      'Part of the Zig Customized Dry Season Capsule. High-rise double-pleated wide trousers in breathable ivory cotton-linen with horn buttons and crisp center creases.',
    fabricOrMaterial: '70% Linen · 30% Organic Cotton',
    priceUsd: 78,
    visualFallbackType: 'trousers',
    visualAccentHex: '#071B3A',
    hasVariations: true,
    variants: [
      { id: 'v-trs-30-wht', size: '30', colorName: 'Coastal Chalk', colorHex: '#F1F5F9', sku: 'ZIG-TR-30-WHT', stockQuantity: 3 },
      { id: 'v-trs-32-wht', size: '32', colorName: 'Coastal Chalk', colorHex: '#F1F5F9', sku: 'ZIG-TR-32-WHT', stockQuantity: 5 },
      { id: 'v-trs-34-wht', size: '34', colorName: 'Coastal Chalk', colorHex: '#F1F5F9', sku: 'ZIG-TR-34-WHT', stockQuantity: 4 },
      { id: 'v-trs-32-nvy', size: '32', colorName: 'Deep Navy', colorHex: '#071B3A', sku: 'ZIG-TR-32-NVY', stockQuantity: 2 },
    ],
    stockQuantity: 14,
    isAvailable: true,
    isFeatured: true,
    isNewArrival: false,
    isPopular: false,
    createdAt: '2026-12-05T15:30:00Z',
    updatedAt: '2026-12-13T17:10:00Z',
  },
];

/**
 * Payment Provider Options (Phase 5 Placeholder Architecture)
 */
export const PAYMENT_PROVIDERS: PaymentProviderOption[] = [
  {
    code: 'mobile_money_pending',
    label: 'Mobile Money (Lonestar Cell MTN / Orange Money)',
    subtitle: 'Pending merchant gateway integration — unavailable in Phase 1',
    status: 'pending_configuration',
    supportsOnlineExecution: false,
  },
  {
    code: 'cash_on_delivery_pending',
    label: 'Cash on Delivery (Monrovia Zones)',
    subtitle: 'Pending courier & order dispatch activation in Phase 5',
    status: 'pending_configuration',
    supportsOnlineExecution: false,
  },
];

export const MONROVIA_COMMUNITIES = [
  'Sinkor',
  'Congo Town',
  'Mamba Point',
  'Central Monrovia / Broad Street',
  'Paynesville',
  'Old Road',
  'Brewerville',
  'Bushrod Island',
];
