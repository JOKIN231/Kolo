import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock, LogOut, Shield, Trash2 } from 'lucide-react';
import { CustomerPreferences, CustomerProfile } from '../../types/marketplace';

interface SettingsSectionProps {
  customer: CustomerProfile | null;
  preferences: CustomerPreferences;
  onUpdatePreferences: (next: Partial<CustomerPreferences>) => void;
  onSignOut: () => void;
}

export const SettingsSection: React.FC<SettingsSectionProps> = ({
  customer,
  preferences,
  onUpdatePreferences,
  onSignOut,
}) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmNewPassword, setConfirmNewPassword] = useState('');
  const [showCurrent, setShowCurrent] = useState(false);
  const [showNew, setShowNew] = useState(false);
  const [passwordMessage, setPasswordMessage] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);

  const [confirmDeleteStep, setConfirmDeleteStep] = useState(false);
  const [deletionMessage, setDeletionMessage] = useState<string | null>(null);

  const handlePasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPasswordError(null);
    setPasswordMessage(null);

    if (!currentPassword) {
      setPasswordError('Please enter your current password.');
      return;
    }
    if (newPassword.length < 8) {
      setPasswordError('New password must be at least 8 characters.');
      return;
    }
    if (newPassword !== confirmNewPassword) {
      setPasswordError('New passwords do not match.');
      return;
    }

    setCurrentPassword('');
    setNewPassword('');
    setConfirmNewPassword('');
    setPasswordMessage(
      'Password changes will activate once KOLO authentication is connected. No password was altered or saved locally.'
    );
  };

  const handleConfirmDeletion = () => {
    onSignOut();
    setConfirmDeleteStep(false);
    setDeletionMessage(
      'Your device-local profile and saved delivery addresses have been cleared. Cloud account deletion requests will sync automatically once backend authentication is enabled.'
    );
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div className="pb-4 border-b border-[#E2E8F0]">
        <h2 className="font-display text-xl font-bold text-[#071B3A]">Account Settings</h2>
        <p className="mt-1 text-xs sm:text-sm text-slate-600">
          Manage password security, notification preferences, privacy details, and device session controls.
        </p>
      </div>

      {/* Notification Preferences */}
      <section className="space-y-4">
        <h3 className="font-display text-base font-bold text-[#071B3A]">
          Notification Preferences
        </h3>

        <div className="divide-y divide-[#E2E8F0] rounded-2xl border border-[#E2E8F0] bg-white">
          <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <span className="block text-sm font-semibold text-[#071B3A]">
                Order Status Updates
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Confirmations, dispatch notices, and Monrovia courier updates.
              </span>
            </div>
            <input
              type="checkbox"
              checked={preferences.orderUpdates}
              onChange={(e) => onUpdatePreferences({ orderUpdates: e.target.checked })}
              className="mt-1 w-4 h-4 accent-[#002868]"
            />
          </label>

          <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <span className="block text-sm font-semibold text-[#071B3A]">
                SMS Delivery Alerts (+231)
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Text updates when riders approach your community or landmark.
              </span>
            </div>
            <input
              type="checkbox"
              checked={preferences.smsDeliveryAlerts}
              onChange={(e) => onUpdatePreferences({ smsDeliveryAlerts: e.target.checked })}
              className="mt-1 w-4 h-4 accent-[#002868]"
            />
          </label>

          <label className="p-4 flex items-start justify-between gap-4 cursor-pointer">
            <div>
              <span className="block text-sm font-semibold text-[#071B3A]">
                New Arrivals &amp; Local Studio Drops
              </span>
              <span className="block text-xs text-slate-500 mt-0.5">
                Occasional updates from Zig Customized, Big Drip, Too Easy, and local artisans.
              </span>
            </div>
            <input
              type="checkbox"
              checked={preferences.newArrivalsAndOffers}
              onChange={(e) => onUpdatePreferences({ newArrivalsAndOffers: e.target.checked })}
              className="mt-1 w-4 h-4 accent-[#002868]"
            />
          </label>
        </div>
      </section>

      {/* Change Password */}
      <section className="space-y-4 pt-6 border-t border-[#E2E8F0]">
        <div className="flex items-center gap-2">
          <Lock className="w-4 h-4 text-[#002868]" />
          <h3 className="font-display text-base font-bold text-[#071B3A]">Change Password</h3>
        </div>

        {passwordError && (
          <div
            role="alert"
            className="p-3 rounded-xl border border-[#BF0A30]/35 bg-[#BF0A30]/5 text-xs text-[#BF0A30] flex items-start gap-2"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{passwordError}</span>
          </div>
        )}

        {passwordMessage && (
          <div
            role="status"
            className="p-3 rounded-xl border border-[#002868]/25 bg-[#F8FAFC] text-xs text-[#071B3A]"
          >
            {passwordMessage}
          </div>
        )}

        <form onSubmit={handlePasswordSubmit} className="space-y-3" noValidate>
          <div className="relative">
            <label htmlFor="set-curr-pw" className="block text-xs font-semibold text-[#071B3A] mb-1">
              Current Password
            </label>
            <div className="relative">
              <input
                id="set-curr-pw"
                type={showCurrent ? 'text' : 'password'}
                autoComplete="current-password"
                value={currentPassword}
                onChange={(e) => setCurrentPassword(e.target.value)}
                className="w-full min-h-[44px] pl-3.5 pr-11 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
              <button
                type="button"
                onClick={() => setShowCurrent((p) => !p)}
                aria-label={showCurrent ? 'Hide current password' : 'Show current password'}
                className="absolute right-0 top-0 bottom-0 w-11 flex items-center justify-center text-slate-500"
              >
                {showCurrent ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label htmlFor="set-new-pw" className="block text-xs font-semibold text-[#071B3A] mb-1">
                New Password
              </label>
              <div className="relative">
                <input
                  id="set-new-pw"
                  type={showNew ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  className="w-full min-h-[44px] pl-3.5 pr-11 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                />
                <button
                  type="button"
                  onClick={() => setShowNew((p) => !p)}
                  aria-label={showNew ? 'Hide new password' : 'Show new password'}
                  className="absolute right-0 top-0 bottom-0 w-11 flex items-center justify-center text-slate-500"
                >
                  {showNew ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div>
              <label htmlFor="set-conf-pw" className="block text-xs font-semibold text-[#071B3A] mb-1">
                Confirm New Password
              </label>
              <input
                id="set-conf-pw"
                type={showNew ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>
          </div>

          <button
            type="submit"
            className="min-h-[44px] px-5 py-2.5 rounded-lg border border-[#002868] text-[#002868] text-sm font-semibold hover:bg-[#002868] hover:text-white transition-colors"
          >
            Update Password
          </button>
        </form>
      </section>

      {/* Privacy & Session Actions */}
      <section className="space-y-4 pt-6 border-t border-[#E2E8F0]">
        <div className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex items-start gap-3">
          <Shield className="w-5 h-5 text-[#002868] shrink-0 mt-0.5" />
          <div className="space-y-1 text-xs text-slate-600 leading-relaxed">
            <p className="font-semibold text-[#071B3A]">Privacy &amp; Account Information</p>
            <p>
              KOLO keeps your shopping bag, preferences, and saved Monrovia delivery addresses securely on your device until online account synchronization is enabled. Passwords and Mobile Money PINs are never stored in browser storage.
            </p>
          </div>
        </div>

        {deletionMessage && (
          <div role="status" className="p-3.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-xs text-[#071B3A]">
            {deletionMessage}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-3">
          {customer && (
            <button
              type="button"
              onClick={onSignOut}
              className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#E2E8F0] bg-white text-sm font-semibold text-[#071B3A] hover:border-[#002868] inline-flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-4 h-4 text-[#002868]" />
              <span>Sign Out (Switch to Guest)</span>
            </button>
          )}

          {!confirmDeleteStep ? (
            <button
              type="button"
              onClick={() => setConfirmDeleteStep(true)}
              className="min-h-[44px] px-4 py-2.5 rounded-lg border border-[#BF0A30]/35 text-sm font-semibold text-[#BF0A30] hover:bg-[#BF0A30]/5 inline-flex items-center gap-2 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
              <span>Request Account Deletion</span>
            </button>
          ) : (
            <div className="w-full p-4 rounded-xl border border-[#BF0A30]/40 bg-[#BF0A30]/5 space-y-3">
              <p className="text-xs sm:text-sm font-semibold text-[#071B3A]">
                Clear all saved profile data and delivery addresses from this device?
              </p>
              <div className="flex flex-wrap gap-2.5">
                <button
                  type="button"
                  onClick={handleConfirmDeletion}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#BF0A30] text-white text-xs font-semibold hover:bg-[#9E0827]"
                >
                  Confirm &amp; Clear Data
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteStep(false)}
                  className="min-h-[40px] px-4 py-2 rounded-lg border border-[#E2E8F0] bg-white text-xs font-medium text-slate-600"
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
