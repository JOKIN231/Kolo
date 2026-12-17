import React from 'react';
import { ArrowLeft, CheckCircle2, Circle, MapPin, Package } from 'lucide-react';
import { CustomerOrder, OrderDeliveryStatus } from '../../types/marketplace';

interface OrdersSectionProps {
  orders: CustomerOrder[];
  selectedOrderId?: string;
  statusFilter: string;
  onFilterChange: (status: string) => void;
  onSelectOrder: (orderId: string) => void;
  onBackToOrders: () => void;
  onShopNow: () => void;
}

const STATUS_LABELS: Record<OrderDeliveryStatus, string> = {
  pending: 'Pending',
  confirmed: 'Confirmed',
  processing: 'Processing',
  shipped: 'Dispatched',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
};

export const OrdersSection: React.FC<OrdersSectionProps> = ({
  orders,
  selectedOrderId,
  statusFilter,
  onFilterChange,
  onSelectOrder,
  onBackToOrders,
  onShopNow,
}) => {
  const selectedOrder = selectedOrderId
    ? orders.find((o) => o.id === selectedOrderId)
    : undefined;

  if (selectedOrderId && selectedOrder) {
    return (
      <div className="space-y-6">
        <button
          type="button"
          onClick={onBackToOrders}
          className="min-h-[40px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#002868]"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to My Orders</span>
        </button>

        <div className="p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-slate-500">Order Reference</p>
            <h2 className="font-display text-xl font-bold text-[#071B3A] tabular-nums">
              {selectedOrder.referenceNumber}
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Placed{' '}
              {new Date(selectedOrder.createdAt).toLocaleDateString('en-US', {
                year: 'numeric',
                month: 'short',
                day: 'numeric',
              })}
            </p>
          </div>

          <div className="text-left sm:text-right">
            <span className="block text-xs font-medium text-slate-500">Delivery Status</span>
            <span className="text-sm font-bold text-[#002868]">
              {STATUS_LABELS[selectedOrder.deliveryStatus]}
            </span>
          </div>
        </div>

        {/* Order Progress Timeline */}
        <section className="p-5 sm:p-6 rounded-2xl border border-[#E2E8F0] bg-white space-y-4">
          <h3 className="font-display text-base font-bold text-[#071B3A]">
            Delivery Progress
          </h3>
          <ol className="space-y-3">
            {selectedOrder.timeline.map((stage) => (
              <li key={stage.step} className="flex items-start gap-3">
                {stage.completed ? (
                  <CheckCircle2 className="w-5 h-5 text-[#002868] shrink-0 mt-0.5" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300 shrink-0 mt-0.5" />
                )}
                <div>
                  <p
                    className={`text-sm font-semibold ${
                      stage.completed ? 'text-[#071B3A]' : 'text-slate-400'
                    }`}
                  >
                    {stage.step}
                  </p>
                  {stage.timestamp && (
                    <p className="text-xs text-slate-500">{stage.timestamp}</p>
                  )}
                  {stage.note && (
                    <p className="text-xs text-slate-600 mt-0.5">{stage.note}</p>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Items & Shipping Address */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-7 p-5 rounded-2xl border border-[#E2E8F0] bg-white space-y-4">
            <h3 className="font-display text-base font-bold text-[#071B3A]">Items</h3>
            <div className="divide-y divide-[#F1F5F9]">
              {selectedOrder.items.map((item, idx) => (
                <div
                  key={`${item.productId}-${idx}`}
                  className="py-3 first:pt-0 last:pb-0 flex items-start justify-between gap-4 text-sm"
                >
                  <div>
                    <p className="font-semibold text-[#071B3A]">{item.productName}</p>
                    <p className="text-xs text-slate-500">
                      {item.vendorName} · {item.variantLabel} × {item.quantity}
                    </p>
                  </div>
                  <span className="font-sans tabular-nums font-semibold text-[#071B3A]">
                    ${item.lineTotalUsd.toFixed(2)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 rounded-2xl border border-[#E2E8F0] bg-white space-y-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#071B3A]">
                <MapPin className="w-4 h-4 text-[#002868]" />
                <span>Delivery Address</span>
              </div>
              <p className="text-xs font-semibold text-[#071B3A]">
                {selectedOrder.shippingAddress.recipientName}
              </p>
              <p className="text-xs text-slate-600">
                {selectedOrder.shippingAddress.streetLandmark},{' '}
                {selectedOrder.shippingAddress.cityOrCommunity},{' '}
                {selectedOrder.shippingAddress.county}
              </p>
              <p className="text-xs text-slate-500">{selectedOrder.shippingAddress.phone}</p>
            </div>

            <div className="p-5 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Subtotal</span>
                <span className="font-sans tabular-nums">${selectedOrder.subtotalUsd.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Delivery</span>
                <span className="font-sans tabular-nums">${selectedOrder.deliveryFeeUsd.toFixed(2)}</span>
              </div>
              <div className="pt-2 border-t border-[#E2E8F0] flex justify-between font-bold text-[#071B3A]">
                <span>Total (USD)</span>
                <span className="font-sans tabular-nums">${selectedOrder.totalUsd.toFixed(2)}</span>
              </div>
              <p className="pt-1 text-xs text-slate-500">
                Payment: {selectedOrder.paymentMethodLabel} ({selectedOrder.paymentStatus})
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const filteredOrders = orders.filter((order) => {
    if (statusFilter === 'all') return true;
    if (statusFilter === 'pending') {
      return order.deliveryStatus === 'pending' || order.deliveryStatus === 'confirmed';
    }
    return order.deliveryStatus === statusFilter;
  });

  return (
    <div className="space-y-6">
      <div className="pb-4 border-b border-[#E2E8F0]">
        <h2 className="font-display text-xl font-bold text-[#071B3A]">My Orders</h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Review completed purchases, payment status, and Monrovia delivery tracking.
        </p>
      </div>

      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2">
        {[
          { id: 'all', label: 'All Orders' },
          { id: 'pending', label: 'Pending' },
          { id: 'processing', label: 'Processing' },
          { id: 'shipped', label: 'Shipped' },
          { id: 'delivered', label: 'Delivered' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => onFilterChange(tab.id)}
            className={`min-h-[38px] px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
              statusFilter === tab.id
                ? 'bg-[#002868] text-white'
                : 'border border-[#E2E8F0] bg-white text-slate-600 hover:border-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {filteredOrders.length === 0 ? (
        <div className="p-8 sm:p-12 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] text-center space-y-3">
          <Package className="w-9 h-9 text-[#002868] mx-auto" />
          <h3 className="font-display text-lg font-bold text-[#071B3A]">
            You haven’t placed an order yet
          </h3>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto leading-relaxed">
            Once online checkout is enabled and you complete a purchase with a Liberian fashion studio, your order reference, payment status, and delivery timeline will appear here.
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={onShopNow}
              className="min-h-[44px] px-6 py-2.5 rounded-lg bg-[#BF0A30] text-white text-sm font-semibold hover:bg-[#9E0827] transition-colors"
            >
              Shop Now
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredOrders.map((order) => (
            <article
              key={order.id}
              className="p-5 rounded-2xl border border-[#E2E8F0] bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-4"
            >
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2.5">
                  <span className="font-sans tabular-nums text-sm font-bold text-[#071B3A]">
                    {order.referenceNumber}
                  </span>
                  <span className="text-xs font-semibold text-[#002868]">
                    {STATUS_LABELS[order.deliveryStatus]}
                  </span>
                </div>
                <p className="text-xs text-slate-500">
                  {new Date(order.createdAt).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric',
                  })}{' '}
                  · {order.items.length} item{order.items.length === 1 ? '' : 's'}
                </p>
                <p className="text-xs text-slate-600">
                  {order.paymentMethodLabel} ({order.paymentStatus})
                </p>
              </div>

              <div className="flex sm:flex-col items-center sm:items-end justify-between gap-2">
                <span className="font-sans tabular-nums text-base font-bold text-[#071B3A]">
                  ${order.totalUsd.toFixed(2)}
                </span>
                <button
                  type="button"
                  onClick={() => onSelectOrder(order.id)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-[#E2E8F0] text-xs font-semibold text-[#002868] hover:border-[#002868] transition-colors"
                >
                  View Order Details
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
