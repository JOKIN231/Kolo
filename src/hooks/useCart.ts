import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { DEV_PRODUCTS } from '../data/devCatalog';
import { CartItem, Product } from '../types/marketplace';

const GUEST_CART_STORAGE_KEY = 'kolo_guest_cart_v1';
const LEGACY_CART_STORAGE_KEY = 'kolo_phase1_cart_v1';

function getCartStorageKey(userId: string | null): string {
  return userId ? `kolo_account_cart_v1_${userId}` : GUEST_CART_STORAGE_KEY;
}

function readCartFromStorage(storageKey: string): CartItem[] {
  try {
    const raw = localStorage.getItem(storageKey);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (entry): entry is CartItem =>
        !!entry &&
        typeof entry === 'object' &&
        typeof entry.key === 'string' &&
        typeof entry.productId === 'string' &&
        typeof entry.variantId === 'string' &&
        typeof entry.quantity === 'number' &&
        entry.quantity > 0
    );
  } catch {
    return [];
  }
}

function readInitialGuestCart(): CartItem[] {
  const guestItems = readCartFromStorage(GUEST_CART_STORAGE_KEY);
  if (guestItems.length > 0) return guestItems;
  const legacyItems = readCartFromStorage(LEGACY_CART_STORAGE_KEY);
  if (legacyItems.length > 0) {
    try {
      localStorage.setItem(GUEST_CART_STORAGE_KEY, JSON.stringify(legacyItems));
      localStorage.removeItem(LEGACY_CART_STORAGE_KEY);
    } catch {
      // Ignore storage migration errors
    }
    return legacyItems;
  }
  return [];
}

/**
 * Deduplicate and stock-clamp cart items when merging a guest bag into an authenticated customer's bag.
 */
export function mergeCartItems(guestItems: CartItem[], accountItems: CartItem[]): CartItem[] {
  const mergedMap = new Map<string, CartItem>();

  for (const item of [...accountItems, ...guestItems]) {
    const product = DEV_PRODUCTS.find((p) => p.id === item.productId);
    if (!product || !product.isAvailable) continue;
    const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
    if (!variant || variant.stockQuantity <= 0) continue;

    const existing = mergedMap.get(item.key);
    const combinedQty = (existing?.quantity ?? 0) + Math.max(1, item.quantity);
    const clampedQty = Math.min(combinedQty, variant.stockQuantity);

    mergedMap.set(item.key, {
      key: item.key,
      productId: product.id,
      variantId: variant.id,
      vendorId: product.vendorId,
      quantity: clampedQty,
    });
  }

  return Array.from(mergedMap.values());
}

export interface HydratedCartItem extends CartItem {
  product: Product;
  variantLabel: string;
  unitPriceUsd: number;
  maxStock: number;
  lineSubtotalUsd: number;
}

export function useCart(authenticatedUserId: string | null = null) {
  const activeScopeRef = useRef<string | null>(authenticatedUserId);

  const [items, setItems] = useState<CartItem[]>(() =>
    authenticatedUserId
      ? readCartFromStorage(getCartStorageKey(authenticatedUserId))
      : readInitialGuestCart()
  );

  // Switch active cart store cleanly when authentication state changes
  useEffect(() => {
    if (authenticatedUserId) {
      const accountKey = getCartStorageKey(authenticatedUserId);
      const accountItems = readCartFromStorage(accountKey);
      const guestItems = readCartFromStorage(GUEST_CART_STORAGE_KEY);

      if (guestItems.length > 0) {
        const merged = mergeCartItems(guestItems, accountItems);
        activeScopeRef.current = authenticatedUserId;
        setItems(merged);
        try {
          localStorage.setItem(accountKey, JSON.stringify(merged));
          localStorage.removeItem(GUEST_CART_STORAGE_KEY);
        } catch {
          // Ignore storage errors
        }
      } else {
        activeScopeRef.current = authenticatedUserId;
        setItems(accountItems);
      }
    } else {
      activeScopeRef.current = null;
      setItems(readInitialGuestCart());
    }
  }, [authenticatedUserId]);

  // Persist changes to active cart scope only after scope transition completes
  useEffect(() => {
    if (activeScopeRef.current !== authenticatedUserId) return;
    const activeKey = getCartStorageKey(authenticatedUserId);
    try {
      localStorage.setItem(activeKey, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [items, authenticatedUserId]);

  const hydratedItems: HydratedCartItem[] = useMemo(() => {
    return items
      .map((item) => {
        const product = DEV_PRODUCTS.find((p) => p.id === item.productId);
        if (!product || !product.isAvailable) return null;

        const variant = product.variants.find((v) => v.id === item.variantId) || product.variants[0];
        if (!variant) return null;

        const maxStock = variant.stockQuantity;
        if (maxStock <= 0) return null;

        const clampedQty = Math.min(Math.max(1, item.quantity), maxStock);
        const unitPriceUsd =
          variant.priceOverrideUsd ?? product.discountedPriceUsd ?? product.priceUsd;

        const labelParts = [variant.size, variant.colorName].filter(Boolean);
        const variantLabel = labelParts.length > 0 ? labelParts.join(' · ') : 'Standard';

        return {
          ...item,
          quantity: clampedQty,
          product,
          variantLabel,
          unitPriceUsd,
          maxStock,
          lineSubtotalUsd: unitPriceUsd * clampedQty,
        };
      })
      .filter((entry): entry is HydratedCartItem => entry !== null);
  }, [items]);

  const totalCount = useMemo(
    () => hydratedItems.reduce((sum, item) => sum + item.quantity, 0),
    [hydratedItems]
  );

  const subtotalUsd = useMemo(
    () => hydratedItems.reduce((sum, item) => sum + item.lineSubtotalUsd, 0),
    [hydratedItems]
  );

  const getQuantityInCart = useCallback(
    (productId: string, variantId: string) => {
      const key = `${productId}__${variantId}`;
      return hydratedItems.find((i) => i.key === key)?.quantity ?? 0;
    },
    [hydratedItems]
  );

  const addItem = (product: Product, variantId: string, quantity: number) => {
    const variant = product.variants.find((v) => v.id === variantId);
    if (!variant || variant.stockQuantity <= 0) {
      return { ok: false, reason: 'Selected variation is currently out of stock.' };
    }

    const key = `${product.id}__${variant.id}`;
    let added = false;

    setItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      const currentQty = existing?.quantity ?? 0;
      const nextQty = Math.min(currentQty + quantity, variant.stockQuantity);
      if (nextQty === currentQty && existing) {
        return prev;
      }
      added = true;
      if (existing) {
        return prev.map((i) => (i.key === key ? { ...i, quantity: nextQty } : i));
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          variantId: variant.id,
          vendorId: product.vendorId,
          quantity: Math.min(quantity, variant.stockQuantity),
        },
      ];
    });

    return { ok: added, reason: added ? undefined : 'Maximum available stock already in bag.' };
  };

  const updateQuantity = (key: string, nextQty: number) => {
    if (nextQty <= 0) {
      setItems((prev) => prev.filter((i) => i.key !== key));
      return;
    }
    setItems((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const product = DEV_PRODUCTS.find((p) => p.id === item.productId);
        const variant = product?.variants.find((v) => v.id === item.variantId);
        const maxStock = variant?.stockQuantity ?? 1;
        return { ...item, quantity: Math.min(nextQty, maxStock) };
      })
    );
  };

  const removeItem = (key: string) => {
    setItems((prev) => prev.filter((i) => i.key !== key));
  };

  const clearCart = () => setItems([]);

  return {
    items: hydratedItems,
    totalCount,
    subtotalUsd,
    getQuantityInCart,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
}
