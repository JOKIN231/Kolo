import React from 'react';
import {
  ArrowRight,
  Lock,
  MapPin,
  Package,
  Settings,
  UserCheck,
} from 'lucide-react';
import {
  CustomerOrder,
  CustomerProfile,
  DeliveryAddress,
} from '../../types/marketplace';

export type AccountSubRoute =
  | 'overview'
  | 'orders'
  | 'addresses'
  | 'profile'
  | 'settings'
  | 'auth';

interface AccountOverviewProps {
  customer: CustomerProfile | null;
  displayFirstName?: string;
  addresses: DeliveryAddress[];
  defaultAddress: DeliveryAddress | null;
  orders: CustomerOrder[];
  onNavigateTab: (tab: AccountSubRoute, orderStatusFilter?: string) => void;
}

export function getInitials(fullName?: string): string {
  if (!fullName?.trim()) return 'KL';
  const parts = fullName.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export const AccountOverview: React.FC<AccountOverviewProps> = ({
  customer,
  displayFirstName,
  addresses,
  defaultAddress,
  orders,
  onNavigateTab,
}) => {
  const counts = {
    pending: orders.filter((o) => o.deliveryStatus === 'pending' || o.deliveryStatus === 'confirmed').length,
    processing: orders.filter((o) => o.deliveryStatus === 'processing').length,
    shipped: orders.filter((o) => o.deliveryStatus === 'shipped').length,
    delivered: orders.filter((o) => o.deliveryStatus === 'delivered').length,
  };

  return (
    <div className="space-y-8">
      {/* Greeting & Sign-In Prompt */}
      <div className="rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
        <div className="flex items-center gap-4">
          {customer?.avatarUrl ? (
            <img
              src={customer.avatarUrl}
              alt={customer.fullName}
              className="w-14 h-14 rounded-full object-cover border border-[#E2E8F0] shrink-0"
            />
          ) : (
            <div className="w-14 h-14 rounded-full bg-[#002868] text-white font-display font-bold text-lg flex items-center justify-center shrink-0">
              {getInitials(customer?.fullName)}
            </div>
          )}

          <div>
            <p className="text-xs font-semibold text-[#002868]">
              {customer ? 'Device Profile Active' : 'Guest Session'}
            </p>
            <h2 className="mt-0.5 font-display text-xl sm:text-2xl font-bold text-[#071B3A]">
              {displayFirstName ? `Welcome back, ${displayFirstName}` : 'Welcome to KOLO'}
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {customer?.fullName
                ? `${customer.fullName}${customer.phone ? ` · ${customer.phone}` : ''}`
                : 'Sign in or save your Monrovia profile and delivery addresses on this device.'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigateTab('auth')}
          className="min-h-[44px] px-4 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#071B3A] transition-colors shrink-0"
        >
          <Lock className="w-4 h-4" />
          <span>{customer ? 'Account Sign In' : 'Sign In / Create Account'}</span>
        </button>
      </div>

      {/* Order Status Summary */}
      <section aria-labelledby="overview-orders-heading" className="space-y-4">
        <div className="flex items-center justify-between gap-3">
          <h3 id="overview-orders-heading" className="font-display text-lg font-semibold text-[#071B3A]">
            Order Status Summary
          </h3>
          <button
            type="button"
            onClick={() => onNavigateTab('orders', 'all')}
            className="text-sm font-semibold text-[#002868] hover:text-[#BF0A30] inline-flex items-center gap-1 transition-colors"
          >
            <span>View All Orders</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
          {[
            { key: 'pending', label: 'Pending', value: counts.pending },
            { key: 'processing', label: 'Processing', value: counts.processing },
            { key: 'shipped', label: 'Shipped', value: counts.shipped },
            { key: 'delivered', label: 'Delivered', value: counts.delivered },
          ].map((stat) => (
            <button
              key={stat.key}
              type="button"
              onClick={() => onNavigateTab('orders', stat.key)}
              className="p-4 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#002868] transition-colors text-left"
            >
              <span className="block text-xs font-medium text-slate-500">{stat.label}</span>
              <span className="mt-1 block font-sans tabular-nums text-2xl font-bold text-[#071B3A]">
                {stat.value}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Access Navigation Cards */}
      <section aria-labelledby="overview-links-heading" className="space-y-4">
        <h3 id="overview-links-heading" className="font-display text-lg font-semibold text-[#071B3A]">
          Manage Your Account
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <button
            type="button"
            onClick={() => onNavigateTab('orders')}
            className="p-5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#002868] transition-colors flex items-start justify-between gap-4 text-left"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#002868]/10 text-[#002868] flex items-center justify-center shrink-0">
                <Package className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#071B3A]">My Orders</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {orders.length === 0
                    ? 'No orders placed yet. Track future Monrovia deliveries here.'
                    : `${orders.length} order${orders.length === 1 ? '' : 's'} recorded`}
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('addresses')}
            className="p-5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#002868] transition-colors flex items-start justify-between gap-4 text-left"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#002868]/10 text-[#002868] flex items-center justify-center shrink-0">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#071B3A]">My Addresses</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {defaultAddress
                    ? `Default: ${defaultAddress.cityOrCommunity}, ${defaultAddress.county}`
                    : `${addresses.length} saved delivery address${addresses.length === 1 ? '' : 'es'}`}
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('profile')}
            className="p-5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#002868] transition-colors flex items-start justify-between gap-4 text-left"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#002868]/10 text-[#002868] flex items-center justify-center shrink-0">
                <UserCheck className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#071B3A]">Personal Information</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  {customer?.fullName
                    ? `${customer.fullName}${customer.email ? ` · ${customer.email}` : ''}`
                    : 'Add your full name, +231 phone, and Monrovia area'}
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('settings')}
            className="p-5 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#002868] transition-colors flex items-start justify-between gap-4 text-left"
          >
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-lg bg-[#002868]/10 text-[#002868] flex items-center justify-center shrink-0">
                <Settings className="w-5 h-5" />
              </div>
              <div>
                <p className="font-display text-base font-bold text-[#071B3A]">Account Settings</p>
                <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                  Password security, notification preferences, privacy &amp; sign-out
                </p>
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-slate-400 shrink-0 mt-1" />
          </button>
        </div>
      </section>
    </div>
  );
};
