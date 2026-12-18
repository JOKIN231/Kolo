import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  Eye,
  EyeOff,
  Info,
  Lock,
  ShoppingBag,
} from 'lucide-react';
import {
  AuthActionResult,
  demoAuthAdapter,
  RecoverySessionStatus,
  RegisterCredentials,
  SignInCredentials,
} from '../../services/authAdapter';

export type AuthScreenView = 'signin' | 'register' | 'forgot' | 'recovery';

interface AuthViewsProps {
  initialTab?: 'signin' | 'register';
  isRecoveryRoute?: boolean;
  bagCount?: number;
  redirectReason?: 'checkout' | 'account' | null;
  onSignIn: (credentials: SignInCredentials) => Promise<AuthActionResult>;
  onRegister: (credentials: RegisterCredentials) => Promise<AuthActionResult>;
  onAuthSuccess: () => void;
  onBackToShopping: () => void;
}

export const AuthViews: React.FC<AuthViewsProps> = ({
  initialTab = 'signin',
  isRecoveryRoute = false,
  bagCount = 0,
  redirectReason = null,
  onSignIn,
  onRegister,
  onAuthSuccess,
  onBackToShopping,
}) => {
  const [screen, setScreen] = useState<AuthScreenView>(
    isRecoveryRoute ? 'recovery' : initialTab
  );

  // Sync external initialTab / recovery route changes
  useEffect(() => {
    if (isRecoveryRoute) {
      setScreen('recovery');
    } else if (initialTab === 'signin' || initialTab === 'register') {
      setScreen(initialTab);
    }
  }, [initialTab, isRecoveryRoute]);

  // Transient form state — passwords are NEVER saved to localStorage or sessionStorage
  const [fullName, setFullName] = useState('');
  const [identifier, setIdentifier] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('+231 ');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [recoveryNotice, setRecoveryNotice] = useState<string | null>(null);

  // Password recovery verification state (never trusted from arbitrary query params)
  const [recoveryStatus, setRecoveryStatus] = useState<'verifying' | RecoverySessionStatus>('verifying');
  const [recoveryVerifyReason, setRecoveryVerifyReason] = useState<string | null>(null);

  useEffect(() => {
    if (screen !== 'recovery') return;
    let active = true;
    setRecoveryStatus('verifying');
    setRecoveryVerifyReason(null);

    demoAuthAdapter.verifyRecoverySession().then((res) => {
      if (!active) return;
      setRecoveryStatus(res.status);
      setRecoveryVerifyReason(res.reason ?? null);
    });

    return () => {
      active = false;
    };
  }, [screen]);

  const switchScreen = (next: AuthScreenView) => {
    setScreen(next);
    setValidationError(null);
    setRecoveryNotice(null);
    setPassword('');
    setConfirmPassword('');
  };

  const handleSignInSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!identifier.trim()) {
      setValidationError('Please enter your email address or +231 phone number.');
      return;
    }
    if (!password) {
      setValidationError('Please enter your password.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await onSignIn({ identifier, password });
      setPassword('');
      if (!result.ok) {
        setValidationError(result.error || 'Unable to sign in. Please check your details.');
        return;
      }
      onAuthSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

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
    if (!acceptedTerms) {
      setValidationError('Please agree to KOLO’s Terms of Use and Privacy Notice to continue.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await onRegister({ fullName, email, phone, password });
      setPassword('');
      setConfirmPassword('');
      if (!result.ok) {
        setValidationError(result.error || 'Unable to create your account right now.');
        return;
      }
      onAuthSuccess();
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleForgotSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setRecoveryNotice(null);

    if (!email.trim() || !email.includes('@')) {
      setValidationError('Please enter your registered email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await demoAuthAdapter.requestPasswordReset(email);
      setRecoveryNotice(result.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleRecoveryPasswordSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);
    setRecoveryNotice(null);

    if (recoveryStatus !== 'verified') {
      setValidationError('A verified recovery session is required to set a new password.');
      return;
    }
    if (password.length < 8) {
      setValidationError('New password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      setValidationError('New passwords do not match.');
      return;
    }

    setIsSubmitting(true);
    try {
      const result = await demoAuthAdapter.completePasswordReset(password);
      setPassword('');
      setConfirmPassword('');
      setRecoveryNotice(result.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const isPrimaryTabScreen = screen === 'signin' || screen === 'register';

  return (
    <div className="max-w-lg mx-auto px-4 sm:px-6 py-8 sm:py-12 pb-24 md:pb-16">
      <button
        type="button"
        onClick={onBackToShopping}
        className="min-h-[44px] inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#002868] transition-colors mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Continue Shopping</span>
      </button>

      <div className="rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-xs space-y-6">
        {/* Only two primary tabs: Sign In and Create Account */}
        {isPrimaryTabScreen && (
          <div className="grid grid-cols-2 border-b border-[#E2E8F0]" role="tablist" aria-label="Authentication Options">
            <button
              type="button"
              role="tab"
              aria-selected={screen === 'signin'}
              onClick={() => switchScreen('signin')}
              className={`min-h-[44px] pb-3 text-sm font-semibold border-b-2 transition-colors ${
                screen === 'signin'
                  ? 'border-[#BF0A30] text-[#002868]'
                  : 'border-transparent text-slate-500 hover:text-[#071B3A]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={screen === 'register'}
              onClick={() => switchScreen('register')}
              className={`min-h-[44px] pb-3 text-sm font-semibold border-b-2 transition-colors ${
                screen === 'register'
                  ? 'border-[#BF0A30] text-[#002868]'
                  : 'border-transparent text-slate-500 hover:text-[#071B3A]'
              }`}
            >
              Create Account
            </button>
          </div>
        )}

        {/* Preserved Bag Reminder when redirected from Checkout or Protected Flow */}
        {bagCount > 0 && isPrimaryTabScreen && (
          <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center gap-2.5 text-xs text-[#071B3A]">
            <ShoppingBag className="w-4 h-4 text-[#002868] shrink-0" />
            <span>
              {redirectReason === 'checkout'
                ? `Your ${bagCount} Shopping Bag item${bagCount === 1 ? '' : 's'} will stay ready for checkout after you sign in.`
                : `Your ${bagCount} Shopping Bag item${bagCount === 1 ? '' : 's'} will be kept in your account.`}
            </span>
          </div>
        )}

        {/* Screen Heading & Customer-Facing Copy */}
        {screen === 'signin' && (
          <div className="space-y-1.5">
            <h1 className="font-editorial text-2xl font-bold text-[#071B3A]">
              Sign in to your KOLO account
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Access your saved delivery addresses and order history.
            </p>
          </div>
        )}

        {screen === 'register' && (
          <div className="space-y-1.5">
            <h1 className="font-editorial text-2xl font-bold text-[#071B3A]">
              Create a KOLO account
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Save your Monrovia delivery details, track orders, and check out faster.
            </p>
          </div>
        )}

        {screen === 'forgot' && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => switchScreen('signin')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002868] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </button>
            <h1 className="font-editorial text-2xl font-bold text-[#071B3A]">
              Forgot your password?
            </h1>
            <p className="text-sm text-slate-600 leading-relaxed">
              Enter your registered email address and we will check recovery options for your account.
            </p>
          </div>
        )}

        {screen === 'recovery' && (
          <div className="space-y-2">
            <button
              type="button"
              onClick={() => switchScreen('signin')}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002868] hover:underline"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Sign In</span>
            </button>
            <h1 className="font-editorial text-2xl font-bold text-[#071B3A]">
              Password Recovery
            </h1>
          </div>
        )}

        {validationError && (
          <div
            role="alert"
            className="p-3.5 rounded-xl border border-[#BF0A30]/35 bg-[#BF0A30]/5 text-xs sm:text-sm text-[#BF0A30] flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{validationError}</span>
          </div>
        )}

        {recoveryNotice && (
          <div
            role="status"
            className="p-3.5 rounded-xl border border-[#002868]/25 bg-[#F8FAFC] text-xs sm:text-sm text-[#071B3A] flex items-start gap-2.5"
          >
            <Info className="w-4 h-4 text-[#002868] shrink-0 mt-0.5" />
            <span className="leading-relaxed">{recoveryNotice}</span>
          </div>
        )}

        {/* SIGN IN FORM */}
        {screen === 'signin' && (
          <form onSubmit={handleSignInSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="auth-identifier" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Email Address or Phone (+231)
              </label>
              <input
                id="auth-identifier"
                type="text"
                autoComplete="username"
                value={identifier}
                onChange={(e) => setIdentifier(e.target.value)}
                placeholder="you@example.com or +231 77 ..."
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label htmlFor="auth-signin-pw" className="block text-xs font-semibold text-[#071B3A]">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => switchScreen('forgot')}
                  className="text-xs font-medium text-[#002868] hover:underline"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  id="auth-signin-pw"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[46px] px-6 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] disabled:opacity-60 transition-colors"
            >
              {isSubmitting ? 'Signing In…' : 'Sign In'}
            </button>

            <p className="text-center text-xs text-slate-600 pt-1">
              New to KOLO?{' '}
              <button
                type="button"
                onClick={() => switchScreen('register')}
                className="font-semibold text-[#002868] hover:underline"
              >
                Create Account
              </button>
            </p>
          </form>
        )}

        {/* CREATE ACCOUNT FORM */}
        {screen === 'register' && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4" noValidate>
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

            <div>
              <label htmlFor="auth-reg-email" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Email Address
              </label>
              <input
                id="auth-reg-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <div>
              <label htmlFor="auth-reg-phone" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Phone Number (+231)
              </label>
              <input
                id="auth-reg-phone"
                type="tel"
                autoComplete="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+231 77 000 0000"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <div>
              <label htmlFor="auth-reg-pw" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  id="auth-reg-pw"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="new-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Minimum 8 characters"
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

            <div>
              <label htmlFor="auth-reg-confirm" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  id="auth-reg-confirm"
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

            <label className="flex items-start gap-2.5 text-xs text-slate-600 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={acceptedTerms}
                onChange={(e) => setAcceptedTerms(e.target.checked)}
                className="mt-0.5 w-4 h-4 accent-[#002868] shrink-0"
              />
              <span>
                I agree to KOLO’s Terms of Use and Privacy Notice for managing my customer account and Monrovia delivery details.
              </span>
            </label>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[46px] px-6 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] disabled:opacity-60 transition-colors"
            >
              {isSubmitting ? 'Creating Account…' : 'Create Account'}
            </button>

            <p className="text-center text-xs text-slate-600 pt-1">
              Already have an account?{' '}
              <button
                type="button"
                onClick={() => switchScreen('signin')}
                className="font-semibold text-[#002868] hover:underline"
              >
                Sign In
              </button>
            </p>
          </form>
        )}

        {/* FORGOT PASSWORD FORM (Only reachable from Sign In's Forgot password? link) */}
        {screen === 'forgot' && (
          <form onSubmit={handleForgotSubmit} className="space-y-4" noValidate>
            <div>
              <label htmlFor="auth-forgot-email" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                Registered Email Address
              </label>
              <input
                id="auth-forgot-email"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[46px] px-6 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] disabled:opacity-60 transition-colors"
            >
              {isSubmitting ? 'Checking…' : 'Request Password Recovery'}
            </button>
          </form>
        )}

        {/* RECOVERY ROUTE HANDLER (#/auth/recovery) */}
        {screen === 'recovery' && (
          <>
            {recoveryStatus === 'verifying' && (
              <p className="text-sm text-slate-600">Verifying recovery session…</p>
            )}

            {recoveryStatus === 'invalid' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl border border-[#BF0A30]/30 bg-[#BF0A30]/5 flex items-start gap-3 text-xs sm:text-sm text-[#071B3A]">
                  <Lock className="w-4 h-4 text-[#BF0A30] shrink-0 mt-0.5" />
                  <p className="leading-relaxed">
                    {recoveryVerifyReason ||
                      'This password recovery session is invalid or expired. Please request a new recovery link from Sign In.'}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => switchScreen('signin')}
                  className="w-full min-h-[44px] px-5 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] transition-colors"
                >
                  Return to Sign In
                </button>
              </div>
            )}

            {/* Set New Password is ONLY rendered when recovery session is verified by Auth server */}
            {recoveryStatus === 'verified' && (
              <form onSubmit={handleRecoveryPasswordSubmit} className="space-y-4" noValidate>
                <p className="text-sm text-slate-600">
                  Enter and confirm your new password below.
                </p>

                <div>
                  <label htmlFor="auth-new-pw" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <input
                      id="auth-new-pw"
                      type={showPassword ? 'text' : 'password'}
                      autoComplete="new-password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Minimum 8 characters"
                      className="w-full min-h-[44px] pl-3.5 pr-11 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-0 top-0 bottom-0 w-11 flex items-center justify-center text-slate-500"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label htmlFor="auth-new-confirm" className="block text-xs font-semibold text-[#071B3A] mb-1.5">
                    Confirm New Password
                  </label>
                  <input
                    id="auth-new-confirm"
                    type={showPassword ? 'text' : 'password'}
                    autoComplete="new-password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new password"
                    className="w-full min-h-[44px] px-3.5 rounded-lg border border-[#E2E8F0] text-sm focus:outline-none focus:border-[#002868]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full min-h-[46px] px-6 py-2.5 rounded-lg bg-[#002868] text-white text-sm font-semibold hover:bg-[#071B3A] disabled:opacity-60 transition-colors"
                >
                  {isSubmitting ? 'Saving…' : 'Set New Password'}
                </button>
              </form>
            )}
          </>
        )}
      </div>
    </div>
  );
};
