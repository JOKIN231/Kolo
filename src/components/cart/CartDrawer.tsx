import React from 'react';
import { Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { DEV_VENDORS } from '../../data/devCatalog';
import { HydratedCartItem } from '../../hooks/useCart';
import { ProductMedia } from '../brand/ProductMedia';

interface CartDrawerProps {
  isOpen: boolean;
  items: HydratedCartItem[];
  subtotalUsd: number;
  onClose: () => void;
  onUpdateQuantity: (key: string, quantity: number) => void;
  onRemoveItem: (key: string) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  items,
  subtotalUsd,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  const uniqueVendorCount = new Set(items.map((i) => i.vendorId)).size;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#071B3A]/50 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cart-drawer-title"
    >
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md bg-white h-full flex flex-col border-l border-[#E2E8F0] shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#002868]" />
            <h2 id="cart-drawer-title" className="font-display text-lg font-bold text-[#071B3A]">
              Shopping Bag
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close shopping bag"
            className="min-w-[44px] min-h-[44px] flex items-center justify-center rounded-lg text-slate-500 hover:text-[#071B3A] hover:bg-slate-50"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Cart Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <ShoppingBag className="w-10 h-10 text-slate-300 mx-auto" />
              <p className="font-display text-base font-semibold text-[#071B3A]">
                Your shopping bag is empty
              </p>
              <p className="text-sm text-slate-500 max-w-xs mx-auto">
                Add clothing, footwear, bags, or accessories from Monrovia fashion studios to get started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-medium hover:bg-[#071B3A] transition-colors"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <>
              {uniqueVendorCount > 1 && (
                <div className="p-3 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-slate-600 leading-relaxed">
                  Items from {uniqueVendorCount} local studios are combined in one checkout and prepared by each boutique.
                </div>
              )}

              <ul className="divide-y divide-[#F1F5F9]">
                {items.map((item) => {
                  const vendor = DEV_VENDORS.find((v) => v.id === item.vendorId);
                  return (
                    <li key={item.key} className="py-4 flex gap-3.5">
                      <div className="w-20 h-24 rounded-lg overflow-hidden bg-[#F8FAFC] border border-[#E2E8F0] shrink-0">
                        <ProductMedia product={item.product} compact />
                      </div>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="text-sm font-semibold text-[#071B3A] leading-snug line-clamp-2">
                              {item.product.name}
                            </h3>
                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.key)}
                              aria-label={`Remove ${item.product.name}`}
                              className="p-1.5 -mr-1.5 text-slate-400 hover:text-[#BF0A30] transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>

                          <p className="mt-0.5 text-xs text-slate-500 truncate">
                            {vendor?.name} · {item.variantLabel}
                          </p>
                        </div>

                        <div className="pt-2 flex items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-md border border-[#E2E8F0]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, item.quantity - 1)}
                              aria-label="Decrease quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#071B3A] hover:bg-slate-50"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="w-8 text-center text-xs font-sans tabular-nums font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              disabled={item.quantity >= item.maxStock}
                              onClick={() => onUpdateQuantity(item.key, item.quantity + 1)}
                              aria-label="Increase quantity"
                              className="w-8 h-8 flex items-center justify-center text-[#071B3A] hover:bg-slate-50 disabled:text-slate-300"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>

                          <span className="font-sans tabular-nums text-sm font-semibold text-[#071B3A]">
                            ${item.lineSubtotalUsd.toFixed(2)}
                          </span>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </>
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="p-5 border-t border-[#E2E8F0] bg-[#F8FAFC] space-y-4">
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-sm text-slate-600">
                <span>Subtotal</span>
                <span className="font-sans tabular-nums font-semibold text-[#071B3A] text-base">
                  ${subtotalUsd.toFixed(2)} USD
                </span>
              </div>
              <p className="text-xs text-slate-500">
                Delivery options and applicable fees will be displayed before order confirmation.
              </p>
            </div>

            <button
              type="button"
              onClick={onProceedToCheckout}
              className="w-full min-h-[48px] px-5 py-3 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
