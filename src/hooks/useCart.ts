import { useEffect, useMemo, useState } from 'react';
import { DEV_PRODUCTS } from '../data/devCatalog';
import { CartItem, Product } from '../types/marketplace';

const CART_STORAGE_KEY = 'kolo_phase1_cart_v1';

export interface HydratedCartItem extends CartItem {
  product: Product;
  variantLabel: string;
  unitPriceUsd: number;
  maxStock: number;
  lineSubtotalUsd: number;
}

export function useCart() {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues in private browsing
    }
  }, [items]);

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

  const getQuantityInCart = (productId: string, variantId: string) => {
    const key = `${productId}__${variantId}`;
    return hydratedItems.find((i) => i.key === key)?.quantity ?? 0;
  };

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
