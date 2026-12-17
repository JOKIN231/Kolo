import React, { useState } from 'react';
import { AlertCircle, Eye, EyeOff, Lock } from 'lucide-react';
import { AccountSubRoute } from './AccountOverview';

type AuthMode = 'signin' | 'register' | 'forgot' | 'reset';

interface AuthViewsProps {
  onNavigateTab: (tab: AccountSubRoute) => void;
}

export const AuthViews: React.FC<AuthViewsProps> = ({ onNavigateTab }) => {
  const [mode, setMode] = useState<AuthMode>('signin');

  // Form states (held strictly in transient React state — passwords are NEVER persisted in localStorage)
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+231 ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [backendNotice, setBackendNotice] = useState<string | null>(null);

  const switchMode = (nextMode: AuthMode) => {
    setMode(nextMode);
    setValidationError(null);
    setBackendNotice(null);
    setPassword('');
    setConfirmPassword('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setBackendNotice(null);

    if (mode === 'register') {
      if (!fullName.trim()) {
        setValidationError('Please enter your full name.');
        return;
      }
      if (!email.trim() || !email.includes('@')) {
        setValidationError('Please enter a valid email address.');
        return;
      }
      if (!phone.trim() || phone.replace(/\D/g, '').length < 8) {
        setValidationError('Please enter a valid Liberian phone number (+231).');
        return;
      }
      if (password.length < 8) {
        setValidationError('Password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('Passwords do not match.');
        return;
      }
    } else if (mode === 'signin') {
      if (!email.trim()) {
        setValidationError('Please enter your email address or +231 phone number.');
        return;
      }
      if (!password) {
        setValidationError('Please enter your password.');
        return;
      }
    } else if (mode === 'forgot') {
      if (!email.trim() || !email.includes('@')) {
        setValidationError('Please enter the email address associated with your account.');
        return;
      }
    } else if (mode === 'reset') {
      if (password.length < 8) {
        setValidationError('New password must be at least 8 characters.');
        return;
      }
      if (password !== confirmPassword) {
        setValidationError('New passwords do not match.');
        return;
      }
    }

    setIsSubmitting(true);
    window.setTimeout(() => {
      setIsSubmitting(false);
      setPassword('');
      setConfirmPassword('');
      if (mode === 'register') {
        setBackendNotice(
          'Account registration is ready and waiting for KOLO authentication server setup. No account or password was created yet. You can save your delivery profile locally under Personal Information in the meantime.'
        );
      } else if (mode === 'signin') {
        setBackendNotice(
          'Live customer sign-in is not yet connected to the authentication server. Your browsing session and bag remain active on this device.'
        );
      } else if (mode === 'forgot') {
        setBackendNotice(
          'Password reset emails will be sent automatically once KOLO authentication is connected. No email has been sent.'
        );
      } else {
        setBackendNotice(
          'Password updates require an active authentication session and backend connection. No password was modified.'
        );
      }
    }, 350);
  };

  return (
    <div className="max-w-xl space-y-6">
      {/* Mode Switcher */}
      <div className="flex flex-wrap gap-2 pb-4 border-b border-[#E2E8F0]">
        {[
          { id: 'signin', label: 'Sign In' },
          { id: 'register', label: 'Create Account' },
          { id: 'forgot', label: 'Forgot Password' },
          { id: 'reset', label: 'Password Reset' },
        ].map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => switchMode(tab.id as AuthMode)}
            className={`min-h-[40px] px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold transition-colors ${
              mode === tab.id
                ? 'bg-[#002868] text-white'
                : 'border border-[#E2E8F0] bg-white text-slate-600 hover:text-[#071B3A] hover:border-slate-300'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="space-y-1.5">
        <h2 className="font-display text-xl font-bold text-[#071B3A]">
          {mode === 'signin'
            ? 'Sign in to your KOLO account'
            : mode === 'register'
            ? 'Create a KOLO customer account'
            : mode === 'forgot'
            ? 'Recover your password'
            : 'Set a new password'}
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          {mode === 'signin'
            ? 'Access synced Monrovia delivery addresses and order history once online authentication is connected.'
            : mode === 'register'
            ? 'Register with your full name, email, and Liberian phone number (+231).'
            : mode === 'forgot'
            ? 'Enter your email address to request a secure password recovery link.'
            : 'Choose a strong password of at least 8 characters for your account.'}
        </p>
      </div>

      {validationError && (
        <div
          role="alert"
          className="p-3.5 rounded-xl border border-[#BF0A30]/35 bg-[#BF0A30]/5 text-xs sm:text-sm text-[#BF0A30] flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <span>{validationError}</span>
        </div>
      )}

      {backendNotice && (
        <div
          role="status"
          className="p-4 rounded-xl border border-[#002868]/25 bg-[#F8FAFC] text-xs sm:text-sm text-[#071B3A] space-y-2.5"
        >
          <div className="flex items-start gap-2.5">
            <Lock className="w-4 h-4 text-[#002868] shrink-0 mt-0.5" />
            <p className="leading-relaxed">{backendNotice}</p>
          </div>
          <div>
            <button
              type="button"
              onClick={() => onNavigateTab('profile')}
              className="text-xs font-semibold text-[#002868] underline underline-offset-4 hover:text-[#BF0A30]"
            >
              Save name &amp; Monrovia delivery details on this device →
            </button>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        {mode === 'register' && (
          <div>
            <label htmlFor="auth-fullname" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Full Name
            </label>
            <input
              id="auth-fullname"
              type="text"
              autoComplete="name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Enter your full name"
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>
        )}

        {mode !== 'reset' && (
          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              {mode === 'signin' ? 'Email Address or Phone (+231)' : 'Email Address'}
            </label>
            <input
              id="auth-email"
              type={mode === 'signin' ? 'text' : 'email'}
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={mode === 'signin' ? 'you@example.com or +231 77 ...' : 'you@example.com'}
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>
        )}

        {mode === 'register' && (
          <div>
            <label htmlFor="auth-phone" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              Phone Number (+231)
            </label>
            <input
              id="auth-phone"
              type="tel"
              autoComplete="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+231 77 000 0000"
              className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
            />
          </div>
        )}

        {(mode === 'signin' || mode === 'register' || mode === 'reset') && (
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label htmlFor="auth-password" className="block text-xs font-semibold text-[#071B3A]">
                {mode === 'reset' ? 'New Password' : 'Password'}
              </label>
              {mode === 'signin' && (
                <button
                  type="button"
                  onClick={() => switchMode('forgot')}
                  className="text-xs font-medium text-[#002868] hover:underline"
                >
                  Forgot password?
                </button>
              )}
            </div>
            <div className="relative">
              <input
                id="auth-password"
                type={showPassword ? 'text' : 'password'}
                autoComplete={mode === 'signin' ? 'current-password' : 'new-password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={mode === 'signin' ? 'Enter password' : 'Minimum 8 characters'}
                className="w-full min-h-[44px] pl-3.5 pr-11 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-0 top-0 bottom-0 w-11 flex items-center justify-center text-slate-500 hover:text-[#071B3A]"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        {(mode === 'register' || mode === 'reset') && (
          <div>
            <label htmlFor="auth-confirm-password" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
              {mode === 'reset' ? 'Confirm New Password' : 'Confirm Password'}
            </label>
            <div className="relative">
              <input
                id="auth-confirm-password"
                type={showConfirmPassword ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Re-enter password"
                className="w-full min-h-[44px] pl-3.5 pr-11 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-label={showConfirmPassword ? 'Hide confirmation password' : 'Show confirmation password'}
                className="absolute right-0 top-0 bottom-0 w-11 flex items-center justify-center text-slate-500 hover:text-[#071B3A]"
              >
                {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full sm:w-auto min-h-[46px] px-6 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] disabled:opacity-60 transition-colors"
        >
          {isSubmitting
            ? 'Checking…'
            : mode === 'signin'
            ? 'Sign In'
            : mode === 'register'
            ? 'Create Account'
            : mode === 'forgot'
            ? 'Send Recovery Link'
            : 'Update Password'}
        </button>
      </form>
    </div>
  );
};
