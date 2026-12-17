import React, { useEffect, useState } from 'react';
import { Camera, CheckCircle2, Trash2 } from 'lucide-react';
import { MONROVIA_COMMUNITIES } from '../../data/devCatalog';
import { SaveProfileInput } from '../../hooks/useCustomerSession';
import { CustomerProfile } from '../../types/marketplace';
import { getInitials } from './AccountOverview';

interface PersonalInfoSectionProps {
  customer: CustomerProfile | null;
  onSaveProfile: (input: SaveProfileInput) => void;
}

export const PersonalInfoSection: React.FC<PersonalInfoSectionProps> = ({
  customer,
  onSaveProfile,
}) => {
  const [fullName, setFullName] = useState(customer?.fullName ?? '');
  const [email, setEmail] = useState(customer?.email ?? '');
  const [phone, setPhone] = useState(customer?.phone || '+231 ');
  const [community, setCommunity] = useState(customer?.community || MONROVIA_COMMUNITIES[0]);
  const [deliveryAddress, setDeliveryAddress] = useState(customer?.deliveryAddress ?? '');
  const [avatarUrl, setAvatarUrl] = useState<string | undefined>(customer?.avatarUrl);
  const [savedFeedback, setSavedFeedback] = useState(false);

  useEffect(() => {
    setFullName(customer?.fullName ?? '');
    setEmail(customer?.email ?? '');
    setPhone(customer?.phone || '+231 ');
    setCommunity(customer?.community || MONROVIA_COMMUNITIES[0]);
    setDeliveryAddress(customer?.deliveryAddress ?? '');
    setAvatarUrl(customer?.avatarUrl);
  }, [customer]);

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setAvatarUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    onSaveProfile({
      fullName,
      email,
      phone,
      avatarUrl,
      community,
      deliveryAddress,
    });
    setSavedFeedback(true);
    window.setTimeout(() => setSavedFeedback(false), 3000);
  };

  const formattedCreatedDate = customer?.createdAt
    ? new Date(customer.createdAt).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      })
    : 'Not yet saved';

  return (
    <div className="max-w-2xl space-y-6">
      <div className="pb-4 border-b border-[#E2E8F0]">
        <h2 className="font-display text-xl font-bold text-[#071B3A]">Personal Information</h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600 leading-relaxed">
          Your name and Monrovia contact details are saved on this device for personalized greetings and faster checkout preparation.
        </p>
      </div>

      {/* Profile Photo Row */}
      <div className="flex flex-wrap items-center gap-4 p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC]">
        {avatarUrl ? (
          <img
            src={avatarUrl}
            alt={fullName || 'Customer profile photo'}
            className="w-16 h-16 rounded-full object-cover border border-[#E2E8F0] shrink-0"
          />
        ) : (
          <div className="w-16 h-16 rounded-full bg-[#002868] text-white font-display font-bold text-xl flex items-center justify-center shrink-0">
            {getInitials(fullName)}
          </div>
        )}

        <div className="flex-1 min-w-[200px] space-y-2">
          <p className="text-sm font-semibold text-[#071B3A]">Profile Photo</p>
          <div className="flex flex-wrap items-center gap-2.5">
            <label className="min-h-[40px] px-3.5 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-semibold text-[#071B3A] hover:border-[#002868] inline-flex items-center gap-1.5 cursor-pointer transition-colors">
              <Camera className="w-4 h-4 text-[#002868]" />
              <span>{avatarUrl ? 'Change Photo' : 'Upload Photo'}</span>
              <input
                type="file"
                accept="image/*"
                onChange={handlePhotoUpload}
                className="sr-only"
              />
            </label>
            {avatarUrl && (
              <button
                type="button"
                onClick={() => setAvatarUrl(undefined)}
                className="min-h-[40px] px-3 py-2 rounded-lg text-xs font-medium text-[#BF0A30] hover:bg-white inline-flex items-center gap-1.5 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Remove</span>
              </button>
            )}
          </div>
        </div>

        <div className="text-left sm:text-right">
          <span className="block text-[11px] font-medium text-slate-500">Profile Since</span>
          <span className="text-xs font-semibold text-[#071B3A]">{formattedCreatedDate}</span>
        </div>
      </div>

      {/* Form — Redundant First Name field removed per polish specification */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="profile-fullname" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Full Name
            </label>
            <input
              id="profile-fullname"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Joseph K. Johnson"
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>

          <div>
            <label htmlFor="profile-email" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Email Address
            </label>
            <input
              id="profile-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="profile-phone" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Phone (+231)
            </label>
            <input
              id="profile-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+231 77 ..."
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>

          <div>
            <label htmlFor="profile-area" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Monrovia Area
            </label>
            <select
              id="profile-area"
              value={community}
              onChange={(e) => setCommunity(e.target.value)}
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] bg-white text-sm focus:outline-none focus:border-[#002868]"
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
        </div>

        <div>
          <label htmlFor="profile-landmark" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
            Street / Landmark
          </label>
          <input
            id="profile-landmark"
            type="text"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            placeholder="Street name, house number, or nearby landmark"
            className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
          />
        </div>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <button
            type="submit"
            className="min-h-[46px] px-6 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
          >
            Save Personal Information
          </button>

          {savedFeedback && (
            <span
              role="status"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-emerald-700"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Saved to your profile</span>
            </span>
          )}
        </div>
      </form>
    </div>
  );
};
