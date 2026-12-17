import React, { useState } from 'react';
import { AlertCircle, ArrowLeft, Lock } from 'lucide-react';
import {
  DEV_VENDORS,
  MONROVIA_COMMUNITIES,
  PAYMENT_PROVIDERS,
} from '../../data/devCatalog';
import { HydratedCartItem } from '../../hooks/useCart';
import {
  CustomerProfile,
  DeliveryAddress,
  PaymentMethodCode,
} from '../../types/marketplace';

interface CheckoutViewProps {
  items: HydratedCartItem[];
  subtotalUsd: number;
  customer: CustomerProfile | null;
  addresses?: DeliveryAddress[];
  defaultAddress?: DeliveryAddress | null;
  onBackToShop: () => void;
}

export const CheckoutView: React.FC<CheckoutViewProps> = ({
  items,
  subtotalUsd,
  customer,
  addresses = [],
  defaultAddress = null,
  onBackToShop,
}) => {
  const initialSource = defaultAddress;
  const [fullName, setFullName] = useState(
    initialSource?.recipientName || customer?.fullName || ''
  );
  const [phone, setPhone] = useState(
    initialSource?.phone || customer?.phone || ''
  );
  const [community, setCommunity] = useState(
    initialSource?.cityOrCommunity || customer?.community || MONROVIA_COMMUNITIES[0]
  );
  const [deliveryAddress, setDeliveryAddress] = useState(
    initialSource?.streetLandmark || customer?.deliveryAddress || ''
  );
  const [instructions, setInstructions] = useState(initialSource?.directions || '');
  const [selectedPayment, setSelectedPayment] = useState<PaymentMethodCode>('mobile_money_pending');
  const [previewSummaryShown, setPreviewSummaryShown] = useState(false);

  const applySavedAddress = (addr: DeliveryAddress) => {
    setFullName(addr.recipientName);
    setPhone(addr.phone);
    setCommunity(addr.cityOrCommunity);
    setDeliveryAddress(addr.streetLandmark);
    setInstructions(addr.directions ?? '');
  };

  const groupedByVendor = Array.from(new Set(items.map((i) => i.vendorId))).map((vendorId) => ({
    vendor: DEV_VENDORS.find((v) => v.id === vendorId),
    items: items.filter((i) => i.vendorId === vendorId),
  }));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPreviewSummaryShown(true);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToShop}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#002868] transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Shopping</span>
      </button>

      <div className="pb-6 border-b border-[#E2E8F0]">
        <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#071B3A]">
          Checkout
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Enter your Monrovia delivery details and review your order summary before placing an order.
        </p>
      </div>

      {items.length === 0 ? (
        <div className="mt-8 p-10 text-center rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC]">
          <p className="text-base font-semibold text-[#071B3A]">Your shopping bag is empty.</p>
          <button
            type="button"
            onClick={onBackToShop}
            className="mt-4 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-medium"
          >
            Browse Fashion
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Delivery & Payment Architecture Form */}
          <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
            <div className="space-y-4">
              <h2 className="font-display text-lg font-semibold text-[#071B3A]">
                1. Delivery Details (Monrovia)
              </h2>

              {addresses.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-medium text-slate-500">Saved addresses:</span>
                  {addresses.map((addr) => (
                    <button
                      key={addr.id}
                      type="button"
                      onClick={() => applySavedAddress(addr)}
                      className="min-h-[36px] px-3 py-1 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#002868] text-xs font-semibold text-[#071B3A] transition-colors"
                    >
                      {addr.label || addr.cityOrCommunity}
                    </button>
                  ))}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                    Full Name
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Enter customer full name"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                  />
                </div>

                <div>
                  <label htmlFor="chk-phone" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                    Phone Number
                  </label>
                  <input
                    id="chk-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+231 77 ..."
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-community" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                    Area / Community
                  </label>
                  <select
                    id="chk-community"
                    value={community}
                    onChange={(e) => setCommunity(e.target.value)}
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
                  >
                    {(MONROVIA_COMMUNITIES.includes(community)
                      ? MONROVIA_COMMUNITIES
                      : [community, ...MONROVIA_COMMUNITIES]
                    ).map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="chk-address" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                    Street / Landmark Address
                  </label>
                  <input
                    id="chk-address"
                    type="text"
                    required
                    value={deliveryAddress}
                    onChange={(e) => setDeliveryAddress(e.target.value)}
                    placeholder="House number, street, or nearby landmark"
                    className="w-full min-h-[44px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="chk-notes" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                  Delivery Instructions (Optional)
                </label>
                <textarea
                  id="chk-notes"
                  rows={2}
                  value={instructions}
                  onChange={(e) => setInstructions(e.target.value)}
                  placeholder="Gate code, preferred delivery window, or landmark cues"
                  className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                />
              </div>
            </div>

            {/* Payment Method Section (Strictly Honest Pending State) */}
            <div className="space-y-4 pt-6 border-t border-[#E2E8F0]">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-lg font-semibold text-[#071B3A]">
                  2. Payment Method
                </h2>
                <span className="text-xs font-sans font-semibold text-[#BF0A30]">Currently Unavailable</span>
              </div>

              <div className="space-y-3">
                {PAYMENT_PROVIDERS.map((provider) => (
                  <label
                    key={provider.code}
                    className={`block p-4 rounded-xl border cursor-pointer transition-colors ${
                      selectedPayment === provider.code
                        ? 'border-[#002868] bg-[#002868]/5'
                        : 'border-[#E2E8F0] bg-white hover:border-slate-300'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value={provider.code}
                        checked={selectedPayment === provider.code}
                        onChange={() => setSelectedPayment(provider.code)}
                        className="mt-1 accent-[#002868]"
                      />
                      <div className="space-y-1">
                        <p className="text-sm font-semibold text-[#071B3A]">{provider.label}</p>
                        <p className="text-xs text-slate-500">{provider.subtitle}</p>
                      </div>
                    </div>
                  </label>
                ))}
              </div>

              <div className="p-3.5 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] flex items-start gap-2.5 text-xs text-slate-600">
                <Lock className="w-4 h-4 text-[#002868] shrink-0 mt-0.5" />
                <span>
                  KOLO never collects or stores mobile money PINs or passwords. Online payment methods are not yet enabled for checkout.
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="w-full min-h-[48px] px-6 py-3 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
            >
              Review Order Details
            </button>

            {previewSummaryShown && (
              <div
                role="status"
                className="p-4 rounded-xl border border-[#BF0A30]/30 bg-[#BF0A30]/5 text-sm text-[#071B3A] flex items-start gap-3"
              >
                <AlertCircle className="w-5 h-5 text-[#BF0A30] shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="font-semibold">
                    Online ordering is not yet enabled.
                  </p>
                  <p className="text-xs text-slate-600 leading-relaxed">
                    No order or payment has been processed. Delivery details for <strong>{community}</strong> and your subtotal (<strong>${subtotalUsd.toFixed(2)}</strong>) have been validated.
                  </p>
                </div>
              </div>
            )}
          </form>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-6 space-y-5">
            <h2 className="font-display text-lg font-semibold text-[#071B3A]">
              Order Summary
            </h2>

            <div className="space-y-4 divide-y divide-[#E2E8F0]">
              {groupedByVendor.map((group) => (
                <div key={group.vendor?.id ?? 'unknown'} className="pt-4 first:pt-0 space-y-2.5">
                  <p className="text-xs font-semibold text-[#002868]">
                    Fulfilment: {group.vendor?.name ?? 'Local Studio'}
                  </p>
                  {group.items.map((item) => (
                    <div key={item.key} className="flex items-start justify-between gap-3 text-sm">
                      <div className="min-w-0">
                        <p className="font-medium text-[#071B3A] truncate">{item.product.name}</p>
                        <p className="text-xs text-slate-500">
                          {item.variantLabel} × {item.quantity}
                        </p>
                      </div>
                      <span className="font-sans tabular-nums font-semibold text-[#071B3A] shrink-0">
                        ${item.lineSubtotalUsd.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              ))}
            </div>

            <div className="pt-4 border-t border-[#E2E8F0] space-y-2 text-sm">
              <div className="flex items-center justify-between text-slate-600">
                <span>Items Subtotal</span>
                <span className="font-sans tabular-nums font-medium">${subtotalUsd.toFixed(2)}</span>
              </div>
              <div className="flex items-center justify-between text-slate-500 text-xs">
                <span>Delivery</span>
                <span>Displayed before order confirmation</span>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between font-semibold text-[#071B3A]">
                <span>Estimated Total (USD)</span>
                <span className="font-sans tabular-nums text-lg">${subtotalUsd.toFixed(2)}</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
};
