import React, { useState } from 'react';
import {
  ArrowLeft,
  LayoutDashboard,
  Lock,
  MapPin,
  Package,
  Settings,
  UserCheck,
} from 'lucide-react';
import { SaveProfileInput, UpsertAddressInput } from '../../hooks/useCustomerSession';
import {
  CustomerOrder,
  CustomerPreferences,
  CustomerProfile,
  DeliveryAddress,
} from '../../types/marketplace';
import { AccountOverview, AccountSubRoute, getInitials } from './AccountOverview';
import { AuthViews } from './AuthViews';
import { PersonalInfoSection } from './PersonalInfoSection';
import { AddressesSection } from './AddressesSection';
import { OrdersSection } from './OrdersSection';
import { SettingsSection } from './SettingsSection';

interface AccountPageProps {
  activeTab: AccountSubRoute;
  selectedOrderId?: string;
  customer: CustomerProfile | null;
  displayFirstName?: string;
  addresses: DeliveryAddress[];
  defaultAddress: DeliveryAddress | null;
  preferences: CustomerPreferences;
  orders: CustomerOrder[];
  onNavigateTab: (tab: AccountSubRoute, orderId?: string) => void;
  onBackToMarketplace: () => void;
  onShopNow: () => void;
  onSaveProfile: (input: SaveProfileInput) => void;
  onUpsertAddress: (input: UpsertAddressInput) => void;
  onDeleteAddress: (id: string) => void;
  onSetDefaultAddress: (id: string) => void;
  onUpdatePreferences: (next: Partial<CustomerPreferences>) => void;
  onSignOut: () => void;
}

const NAV_ITEMS: { id: AccountSubRoute; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'orders', label: 'My Orders', icon: Package },
  { id: 'addresses', label: 'My Addresses', icon: MapPin },
  { id: 'profile', label: 'Personal Info', icon: UserCheck },
  { id: 'settings', label: 'Settings', icon: Settings },
  { id: 'auth', label: 'Sign In / Register', icon: Lock },
];

export const AccountPage: React.FC<AccountPageProps> = ({
  activeTab,
  selectedOrderId,
  customer,
  displayFirstName,
  addresses,
  defaultAddress,
  preferences,
  orders,
  onNavigateTab,
  onBackToMarketplace,
  onShopNow,
  onSaveProfile,
  onUpsertAddress,
  onDeleteAddress,
  onSetDefaultAddress,
  onUpdatePreferences,
  onSignOut,
}) => {
  const [orderStatusFilter, setOrderStatusFilter] = useState('all');

  const handleOverviewNav = (tab: AccountSubRoute, filter?: string) => {
    if (tab === 'orders' && filter) {
      setOrderStatusFilter(filter);
    }
    onNavigateTab(tab);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 pb-24 md:pb-12">
      <button
        type="button"
        onClick={onBackToMarketplace}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#002868] transition-colors mb-5"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Marketplace</span>
      </button>

      {/* Account Header */}
      <div className="pb-6 border-b border-[#E2E8F0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          {customer?.avatarUrl ? (
            <img
              src={customer.avatarUrl}
              alt={customer.fullName}
              className="w-12 h-12 rounded-full object-cover border border-[#E2E8F0] shrink-0"
            />
          ) : (
            <div className="w-12 h-12 rounded-full bg-[#002868] text-white font-display font-bold text-base flex items-center justify-center shrink-0">
              {getInitials(customer?.fullName)}
            </div>
          )}
          <div>
            <h1 className="font-editorial text-2xl sm:text-3xl font-bold text-[#071B3A] tracking-tight">
              Customer Account
            </h1>
            <p className="text-xs sm:text-sm text-slate-600">
              {customer?.fullName
                ? `${customer.fullName} · Monrovia Marketplace`
                : 'Manage your profile, delivery addresses, orders, and preferences'}
            </p>
          </div>
        </div>
      </div>

      {/* Mobile Horizontal Sub-Navigation */}
      <div className="lg:hidden mt-4 -mx-4 px-4 overflow-x-auto border-b border-[#E2E8F0]">
        <nav aria-label="Account sections" className="flex items-center gap-1 min-w-max">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigateTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`min-h-[44px] px-3.5 py-2 inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  isActive
                    ? 'border-[#BF0A30] text-[#002868] font-semibold'
                    : 'border-transparent text-slate-600 hover:text-[#071B3A]'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      {/* Desktop Split Layout + Active Panel */}
      <div className="mt-6 lg:mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <aside className="hidden lg:block lg:col-span-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] p-3">
          <nav aria-label="Account sections" className="space-y-1">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigateTab(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full min-h-[44px] px-3.5 py-2.5 rounded-xl flex items-center gap-3 text-sm font-medium transition-colors text-left ${
                    isActive
                      ? 'bg-[#002868] text-white font-semibold'
                      : 'text-slate-700 hover:bg-white hover:text-[#071B3A]'
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        <section className="lg:col-span-9 min-w-0">
          {activeTab === 'overview' && (
            <AccountOverview
              customer={customer}
              displayFirstName={displayFirstName}
              addresses={addresses}
              defaultAddress={defaultAddress}
              orders={orders}
              onNavigateTab={handleOverviewNav}
            />
          )}

          {activeTab === 'orders' && (
            <OrdersSection
              orders={orders}
              selectedOrderId={selectedOrderId}
              statusFilter={orderStatusFilter}
              onFilterChange={setOrderStatusFilter}
              onSelectOrder={(orderId) => onNavigateTab('orders', orderId)}
              onBackToOrders={() => onNavigateTab('orders')}
              onShopNow={onShopNow}
            />
          )}

          {activeTab === 'addresses' && (
            <AddressesSection
              customer={customer}
              addresses={addresses}
              onUpsertAddress={onUpsertAddress}
              onDeleteAddress={onDeleteAddress}
              onSetDefaultAddress={onSetDefaultAddress}
            />
          )}

          {activeTab === 'profile' && (
            <PersonalInfoSection customer={customer} onSaveProfile={onSaveProfile} />
          )}

          {activeTab === 'settings' && (
            <SettingsSection
              customer={customer}
              preferences={preferences}
              onUpdatePreferences={onUpdatePreferences}
              onSignOut={onSignOut}
            />
          )}

          {activeTab === 'auth' && <AuthViews onNavigateTab={onNavigateTab} />}
        </section>
      </div>
    </div>
  );
};
