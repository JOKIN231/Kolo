import React, { useEffect } from 'react';
import { Lock, ShoppingBag, X } from 'lucide-react';
import { KoloLogo } from '../brand/KoloLogo';

interface AuthGateModalProps {
  isOpen: boolean;
  reason?: 'checkout' | 'account';
  hasBagItems?: boolean;
  onSignIn: () => void;
  onCreateAccount: () => void;
  onDismiss: () => void;
}

export const AuthGateModal: React.FC<AuthGateModalProps> = ({
  isOpen,
  reason = 'account',
  hasBagItems = false,
  onSignIn,
  onCreateAccount,
  onDismiss,
}) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onDismiss();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onDismiss]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#071B3A]/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-gate-title"
    >
      <div className="absolute inset-0" onClick={onDismiss} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-md rounded-t-3xl sm:rounded-2xl bg-white p-6 sm:p-7 border border-[#E2E8F0] shadow-2xl">
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
          <KoloLogo size="sm" />
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Close authentication prompt"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-lg text-slate-500 hover:text-[#071B3A] hover:bg-slate-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5 space-y-2.5">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#002868]">
            <Lock className="w-4 h-4" />
            <span>{reason === 'checkout' ? 'Checkout Security' : 'Customer Account'}</span>
          </div>

          <h2
            id="auth-gate-title"
            className="font-display text-xl sm:text-2xl font-bold text-[#071B3A] leading-snug"
          >
            Sign in to your KOLO account
          </h2>

          <p className="text-sm text-slate-600 leading-relaxed">
            Create an account to manage your delivery addresses, track your orders, and complete your purchases securely.
          </p>

          {hasBagItems && (
            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2.5 text-xs text-[#071B3A]">
              <ShoppingBag className="w-4 h-4 text-[#002868] shrink-0" />
              <span>Your Shopping Bag items stay saved while you sign in.</span>
            </div>
          )}
        </div>

        <div className="mt-6 space-y-2.5">
          <button
            type="button"
            onClick={onSignIn}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
          >
            Sign In
          </button>

          <button
            type="button"
            onClick={onCreateAccount}
            className="w-full min-h-[46px] px-5 py-2.5 rounded-lg border border-[#002868] bg-white text-[#002868] text-sm font-semibold hover:bg-[#002868]/5 transition-colors"
          >
            Create Account
          </button>

          <button
            type="button"
            onClick={onDismiss}
            className="w-full min-h-[42px] px-4 py-2 text-xs sm:text-sm font-medium text-slate-500 hover:text-[#071B3A] transition-colors"
          >
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};
