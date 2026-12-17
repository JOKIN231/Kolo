import React, { useState } from 'react';
import { User, X } from 'lucide-react';
import { MONROVIA_COMMUNITIES } from '../../data/devCatalog';
import { CustomerProfile } from '../../types/marketplace';

interface AccountModalProps {
  isOpen: boolean;
  customer: CustomerProfile | null;
  onClose: () => void;
  onSaveProfile: (profile: CustomerProfile) => void;
  onSignOut: () => void;
}

export const AccountModal: React.FC<AccountModalProps> = ({
  isOpen,
  customer,
  onClose,
  onSaveProfile,
  onSignOut,
}) => {
  const [firstName, setFirstName] = useState(customer?.firstName ?? '');
  const [fullName, setFullName] = useState(customer?.fullName ?? '');
  const [phone, setPhone] = useState(customer?.phone ?? '');
  const [community, setCommunity] = useState(customer?.community || MONROVIA_COMMUNITIES[0]);
  const [deliveryAddress, setDeliveryAddress] = useState(customer?.deliveryAddress ?? '');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName.trim()) return;
    onSaveProfile({
      firstName: firstName.trim(),
      fullName: fullName.trim() || firstName.trim(),
      phone: phone.trim(),
      community,
      deliveryAddress: deliveryAddress.trim(),
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#071B3A]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-modal-title"
    >
      <div className="w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-6 border border-[#E2E8F0] shadow-xl">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
          <div className="flex items-center gap-2.5">
            <User className="w-5 h-5 text-[#002868]" />
            <h2 id="account-modal-title" className="font-display text-lg font-bold text-[#071B3A]">
              Customer Profile
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="min-w-[44px] min-h-[44px] -mr-2 -mt-2 flex items-center justify-center text-slate-500 hover:text-[#071B3A]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <p className="mt-4 text-xs text-slate-600 leading-relaxed">
          Phase 1 Local Preview: Full authentication connects to Supabase Auth in Phase 2. You can set your name here to test KOLO’s personalized greeting and saved Monrovia delivery address on this device.
        </p>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="acc-first" className="block text-xs font-semibold text-[#071B3A] mb-1">
                First Name
              </label>
              <input
                id="acc-first"
                type="text"
                required
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
                placeholder="e.g. Joseph"
                className="w-full min-h-[44px] px-3 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <div>
              <label htmlFor="acc-full" className="block text-xs font-semibold text-[#071B3A] mb-1">
                Full Name
              </label>
              <input
                id="acc-full"
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Optional"
                className="w-full min-h-[44px] px-3 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="acc-phone" className="block text-xs font-semibold text-[#071B3A] mb-1">
                Phone (+231)
              </label>
              <input
                id="acc-phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+231 77 ..."
                className="w-full min-h-[44px] px-3 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <div>
              <label htmlFor="acc-area" className="block text-xs font-semibold text-[#071B3A] mb-1">
                Monrovia Area
              </label>
              <select
                id="acc-area"
                value={community}
                onChange={(e) => setCommunity(e.target.value)}
                className="w-full min-h-[44px] px-3 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
              >
                {MONROVIA_COMMUNITIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="acc-addr" className="block text-xs font-semibold text-[#071B3A] mb-1">
              Street / Landmark
            </label>
            <input
              id="acc-addr"
              type="text"
              value={deliveryAddress}
              onChange={(e) => setDeliveryAddress(e.target.value)}
              placeholder="Optional delivery street or landmark"
              className="w-full min-h-[44px] px-3 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>

          <div className="pt-2 flex flex-col sm:flex-row gap-2.5">
            <button
              type="submit"
              className="flex-1 min-h-[44px] px-4 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
            >
              Save Local Profile
            </button>
            {customer && (
              <button
                type="button"
                onClick={() => {
                  onSignOut();
                  onClose();
                }}
                className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#E2E8F0] text-sm font-medium text-[#BF0A30] hover:bg-slate-50 transition-colors"
              >
                Switch to Guest
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
