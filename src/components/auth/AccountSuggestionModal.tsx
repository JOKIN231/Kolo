import React, { useEffect } from 'react';
import { X } from 'lucide-react';
import { KoloLogo } from '../brand/KoloLogo';

interface AccountSuggestionModalProps {
  isOpen: boolean;
  onCreateAccount: () => void;
  onSignIn: () => void;
  onContinueAsGuest: () => void;
}

export const AccountSuggestionModal: React.FC<AccountSuggestionModalProps> = ({
  isOpen,
  onCreateAccount,
  onSignIn,
  onContinueAsGuest,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onContinueAsGuest();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onContinueAsGuest]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#071B3A]/50 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="account-suggestion-title"
    >
      <div className="absolute inset-0" onClick={onContinueAsGuest} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-6 sm:p-7 border border-[#E2E8F0] shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
          <KoloLogo size="sm" />
          <button
            type="button"
            onClick={onContinueAsGuest}
            aria-label="Close suggestion"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-lg text-slate-500 hover:text-[#071B3A] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          <h2
            id="account-suggestion-title"
            className="font-display text-xl sm:text-2xl font-bold text-[#071B3A] leading-snug"
          >
            Make Shopping Easier with KOLO
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">
            Create an account to save your delivery details, track your orders, and enjoy a smoother shopping experience.
          </p>
        </div>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={onCreateAccount}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
          >
            Create Account
          </button>

          <button
            type="button"
            onClick={onSignIn}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-lg border border-[#002868] bg-white text-[#002868] text-sm font-semibold hover:bg-[#002868]/5 transition-colors"
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={onContinueAsGuest}
            className="w-full min-h-[42px] px-4 py-2 text-xs sm:text-sm font-medium text-slate-500 hover:text-[#071B3A] transition-colors"
          >
            Continue as Guest
          </button>
        </div>
      </div>
    </div>
  );
};
