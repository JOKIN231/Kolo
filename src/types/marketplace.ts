export type MarketId = 'fashion';

export interface MarketConfig {
  id: MarketId;
  name: string;
  slug: string;
  isActive: boolean;
  launchCity: string;
  description: string;
}

export type FashionCategoryId =
  | 'all'
  | 'mens-clothing'
  | 'womens-clothing'
  | 'unisex-clothing'
  | 'shoes-footwear'
  | 'bags'
  | 'accessories'
  | 'fashion-collections';

export interface FashionCategory {
  id: FashionCategoryId;
  marketId: MarketId;
  name: string;
  slug: string;
  description: string;
  sortOrder: number;
}

export type VendorVerificationStatus = 'approved' | 'pending' | 'suspended';

export interface Vendor {
  id: string;
  marketId: MarketId;
  name: string;
  slug: string;
  monogram: string;
  accentColor: string;
  neighborhood: string;
  city: string;
  description: string;
  publicPhone: string;
  publicEmail: string;
  openingHours: string;
  status: VendorVerificationStatus;
  featured: boolean;
  categories: FashionCategoryId[];
}

export interface ProductVariant {
  id: string;
  size?: string;
  colorName?: string;
  colorHex?: string;
  sku: string;
  stockQuantity: number;
  priceOverrideUsd?: number;
}

export interface Product {
  id: string;
  marketId: MarketId;
  vendorId: string;
  categoryId: FashionCategoryId;
  name: string;
  slug: string;
  description: string;
  fabricOrMaterial: string;
  priceUsd: number;
  discountedPriceUsd?: number;
  imageUrl?: string;
  visualFallbackType: 'shirt' | 'dress' | 'footwear' | 'bag' | 'accessories' | 'trousers' | 'tee';
  visualAccentHex?: string;
  hasVariations: boolean;
  variants: ProductVariant[];
  stockQuantity: number;
  isAvailable: boolean;
  isFeatured: boolean;
  isNewArrival: boolean;
  isPopular: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CartItem {
  key: string; // `${productId}__${variantId}`
  productId: string;
  variantId: string;
  vendorId: string;
  quantity: number;
}

export type PaymentMethodCode = 'mobile_money_pending' | 'cash_on_delivery_pending';

export interface PaymentProviderOption {
  code: PaymentMethodCode;
  label: string;
  subtitle: string;
  status: 'pending_configuration' | 'unavailable';
  supportsOnlineExecution: false;
}

export interface CustomerProfile {
  fullName: string;
  /** Derived or migrated from legacy data; not editable as a separate form field */
  firstName?: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  createdAt: string;
  /** Synced with default delivery address for backward compatibility */
  deliveryAddress: string;
  community: string;
}

export interface DeliveryAddress {
  id: string;
  label?: string;
  recipientName: string;
  phone: string;
  county: string;
  cityOrCommunity: string;
  streetLandmark: string;
  directions?: string;
  isDefault: boolean;
  updatedAt: string;
}

export interface CustomerPreferences {
  orderUpdates: boolean;
  smsDeliveryAlerts: boolean;
  newArrivalsAndOffers: boolean;
}

export type OrderDeliveryStatus =
  | 'pending'
  | 'confirmed'
  | 'processing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface OrderLineItem {
  productId: string;
  productName: string;
  vendorId: string;
  vendorName: string;
  variantLabel: string;
  quantity: number;
  unitPriceUsd: number;
  lineTotalUsd: number;
}

export interface OrderTimelineStep {
  step: 'Order Placed' | 'Confirmed' | 'Processing' | 'Dispatched' | 'Delivered';
  completed: boolean;
  timestamp?: string;
  note?: string;
}

export interface CustomerOrder {
  id: string;
  referenceNumber: string;
  createdAt: string;
  items: OrderLineItem[];
  subtotalUsd: number;
  deliveryFeeUsd: number;
  totalUsd: number;
  paymentMethodLabel: string;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'unpaid';
  deliveryStatus: OrderDeliveryStatus;
  shippingAddress: DeliveryAddress;
  timeline: OrderTimelineStep[];
}
