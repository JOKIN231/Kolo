import React, { useState } from 'react';
import { Check, MapPin, Pencil, Plus, Trash2 } from 'lucide-react';
import { LIBERIAN_COUNTIES, MONROVIA_COMMUNITIES } from '../../data/devCatalog';
import { UpsertAddressInput } from '../../hooks/useCustomerSession';
import { CustomerProfile, DeliveryAddress } from '../../types/marketplace';

interface AddressesSectionProps {
  customer: CustomerProfile | null;
  addresses: DeliveryAddress[];
  onUpsertAddress: (input: UpsertAddressInput) => void;
  onDeleteAddress: (id: string) => void;
  onSetDefaultAddress: (id: string) => void;
}

export const AddressesSection: React.FC<AddressesSectionProps> = ({
  customer,
  addresses,
  onUpsertAddress,
  onDeleteAddress,
  onSetDefaultAddress,
}) => {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const [label, setLabel] = useState('');
  const [recipientName, setRecipientName] = useState('');
  const [phone, setPhone] = useState('+231 ');
  const [county, setCounty] = useState('Montserrado');
  const [cityOrCommunity, setCityOrCommunity] = useState(MONROVIA_COMMUNITIES[0]);
  const [streetLandmark, setStreetLandmark] = useState('');
  const [directions, setDirections] = useState('');
  const [isDefault, setIsDefault] = useState(true);

  const openNewForm = () => {
    setEditingId(null);
    setLabel('');
    setRecipientName(customer?.fullName ?? '');
    setPhone(customer?.phone || '+231 ');
    setCounty('Montserrado');
    setCityOrCommunity(MONROVIA_COMMUNITIES[0]);
    setStreetLandmark('');
    setDirections('');
    setIsDefault(addresses.length === 0);
    setIsFormOpen(true);
  };

  const openEditForm = (addr: DeliveryAddress) => {
    setEditingId(addr.id);
    setLabel(addr.label ?? '');
    setRecipientName(addr.recipientName);
    setPhone(addr.phone || '+231 ');
    setCounty(addr.county || 'Montserrado');
    setCityOrCommunity(addr.cityOrCommunity);
    setStreetLandmark(addr.streetLandmark);
    setDirections(addr.directions ?? '');
    setIsDefault(addr.isDefault);
    setIsFormOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!recipientName.trim() || !streetLandmark.trim() || !cityOrCommunity.trim()) return;
    onUpsertAddress({
      id: editingId ?? undefined,
      label,
      recipientName,
      phone,
      county,
      cityOrCommunity,
      streetLandmark,
      directions,
      isDefault,
    });
    setIsFormOpen(false);
    setEditingId(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-[#E2E8F0]">
        <div>
          <h2 className="font-display text-xl font-bold text-[#071B3A]">My Delivery Addresses</h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-600">
            Save Monrovia and Liberian county delivery addresses with landmark guidance for couriers.
          </p>
        </div>

        {!isFormOpen && (
          <button
            type="button"
            onClick={openNewForm}
            className="min-h-[44px] px-4 py-2 rounded-lg bg-[#002868] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 hover:bg-[#071B3A] transition-colors self-start sm:self-auto"
          >
            <Plus className="w-4 h-4" />
            <span>Add Address</span>
          </button>
        )}
      </div>

      {isFormOpen && (
        <form
          onSubmit={handleSubmit}
          className="p-5 sm:p-6 rounded-2xl border border-[#002868]/30 bg-[#F8FAFC] space-y-4"
        >
          <div className="flex items-center justify-between">
            <h3 className="font-display text-base font-bold text-[#071B3A]">
              {editingId ? 'Edit Delivery Address' : 'New Delivery Address'}
            </h3>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="text-xs font-semibold text-slate-600 hover:text-[#071B3A]"
            >
              Cancel
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="addr-recipient" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Recipient Full Name
              </label>
              <input
                id="addr-recipient"
                type="text"
                required
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                placeholder="Full name for delivery"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <div>
              <label htmlFor="addr-phone" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Phone (+231)
              </label>
              <input
                id="addr-phone"
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+231 77 ..."
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label htmlFor="addr-county" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                County / Delivery Area
              </label>
              <select
                id="addr-county"
                value={county}
                onChange={(e) => setCounty(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
              >
                {LIBERIAN_COUNTIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="addr-city" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                City / Community
              </label>
              <input
                id="addr-city"
                type="text"
                required
                list="monrovia-communities-list"
                value={cityOrCommunity}
                onChange={(e) => setCityOrCommunity(e.target.value)}
                placeholder="e.g. Sinkor, Congo Town"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
              />
              <datalist id="monrovia-communities-list">
                {MONROVIA_COMMUNITIES.map((area) => (
                  <option key={area} value={area} />
                ))}
              </datalist>
            </div>

            <div>
              <label htmlFor="addr-label" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Label (Optional)
              </label>
              <input
                id="addr-label"
                type="text"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                placeholder="Home, Office, Shop"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>
          </div>

          <div>
            <label htmlFor="addr-street" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Street &amp; Landmark
            </label>
            <input
              id="addr-street"
              type="text"
              required
              value={streetLandmark}
              onChange={(e) => setStreetLandmark(e.target.value)}
              placeholder="Street name, junction, house number, or nearby landmark"
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>

          <div>
            <label htmlFor="addr-directions" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Additional Delivery Directions (Optional)
            </label>
            <textarea
              id="addr-directions"
              rows={2}
              value={directions}
              onChange={(e) => setDirections(e.target.value)}
              placeholder="Gate color, call instructions, or preferred drop-off cues"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 text-sm text-[#071B3A] cursor-pointer">
            <input
              type="checkbox"
              checked={isDefault}
              onChange={(e) => setIsDefault(e.target.checked)}
              className="w-4 h-4 accent-[#002868]"
            />
            <span>Set as default delivery address</span>
          </label>

          <div className="pt-2 flex flex-wrap gap-3">
            <button
              type="submit"
              className="min-h-[44px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
            >
              {editingId ? 'Save Changes' : 'Save Address'}
            </button>
            <button
              type="button"
              onClick={() => setIsFormOpen(false)}
              className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-medium text-slate-600 hover:text-[#071B3A]"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {addresses.length === 0 ? (
        <div className="p-8 sm:p-10 rounded-2xl border border-[#E2E8F0] bg-[#F8FAFC] text-center space-y-3">
          <MapPin className="w-8 h-8 text-[#002868] mx-auto" />
          <p className="font-display text-base font-bold text-[#071B3A]">
            No delivery addresses saved yet
          </p>
          <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
            Save your Sinkor, Congo Town, Broad Street, Paynesville, or regional Liberia delivery details for faster checkout.
          </p>
          {!isFormOpen && (
            <button
              type="button"
              onClick={openNewForm}
              className="mt-2 min-h-[44px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
            >
              Add Delivery Address
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {addresses.map((addr) => (
            <article
              key={addr.id}
              className={`p-5 rounded-xl border bg-white flex flex-col justify-between gap-4 ${
                addr.isDefault ? 'border-[#002868]' : 'border-[#E2E8F0]'
              }`}
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-display text-sm font-bold text-[#071B3A]">
                    {addr.label || addr.cityOrCommunity}
                  </p>
                  {addr.isDefault && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#002868]">
                      <Check className="w-3.5 h-3.5" />
                      <span>Default</span>
                    </span>
                  )}
                </div>

                <p className="text-sm font-medium text-[#071B3A]">{addr.recipientName}</p>
                <p className="text-xs text-slate-600">{addr.phone}</p>
                <p className="text-xs text-slate-700 leading-relaxed pt-1">
                  {addr.streetLandmark}
                  <br />
                  {addr.cityOrCommunity}, {addr.county}
                </p>
                {addr.directions && (
                  <p className="text-xs text-slate-500 italic">{addr.directions}</p>
                )}
              </div>

              <div className="pt-3 border-t border-[#F1F5F9] flex flex-wrap items-center gap-3 text-xs">
                <button
                  type="button"
                  onClick={() => openEditForm(addr)}
                  className="inline-flex items-center gap-1 font-semibold text-[#002868] hover:underline py-1"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>Edit</span>
                </button>

                {!addr.isDefault && (
                  <button
                    type="button"
                    onClick={() => onSetDefaultAddress(addr.id)}
                    className="font-semibold text-slate-600 hover:text-[#002868] py-1"
                  >
                    Set as Default
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => onDeleteAddress(addr.id)}
                  className="ml-auto inline-flex items-center gap-1 font-medium text-[#BF0A30] hover:underline py-1"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Delete</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
