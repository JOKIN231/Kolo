export type AuthStatus = 'guest' | 'authenticated';

export interface AuthenticatedUser {
  id: string;
  fullName: string;
  email: string;
  phone: string;
  createdAt: string;
}

export type RecoverySessionStatus = 'idle' | 'invalid' | 'verified';

export interface SignInCredentials {
  identifier: string; // email or +231 phone
  password: string;
}

export interface RegisterCredentials {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface AuthActionResult {
  ok: boolean;
  user?: AuthenticatedUser;
  error?: string;
}

export interface RecoveryRequestResult {
  ok: boolean;
  emailServiceConnected: boolean;
  message: string;
}

export interface PasswordUpdateResult {
  ok: boolean;
  message: string;
}

export interface KoloAuthAdapter {
  readonly providerName: 'demo_isolated' | 'supabase';
  getCurrentUser(): AuthenticatedUser | null;
  signIn(credentials: SignInCredentials): Promise<AuthActionResult>;
  register(credentials: RegisterCredentials): Promise<AuthActionResult>;
  signOut(): Promise<void>;
  requestPasswordReset(email: string): Promise<RecoveryRequestResult>;
  verifyRecoverySession(): Promise<{ status: RecoverySessionStatus; reason?: string }>;
  completePasswordReset(newPassword: string): Promise<PasswordUpdateResult>;
}

const DEMO_SESSION_KEY = 'kolo_demo_auth_user_v1';

/**
 * Derive a deterministic, non-sensitive local user ID from the normalized identifier
 * so the demo prototype does not store passwords or tokens in browser storage.
 */
function buildDemoUserId(identifier: string): string {
  const normalized = identifier.trim().toLowerCase().replace(/[^a-z0-9]/g, '_');
  return `demo_cust_${normalized || 'member'}`;
}

function deriveNameFromIdentifier(identifier: string): string {
  const clean = identifier.trim();
  if (clean.includes('@')) {
    const localPart = clean.split('@')[0].replace(/[._-]+/g, ' ').trim();
    if (localPart) {
      return localPart
        .split(/\s+/)
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(' ');
    }
  }
  return 'KOLO Customer';
}

/**
 * Isolated Prototype Authentication Adapter
 * Replace this implementation with Supabase Auth calls in Phase 3 without changing UI components.
 * Passwords are NEVER stored in localStorage or sessionStorage.
 */
export const demoAuthAdapter: KoloAuthAdapter = {
  providerName: 'demo_isolated',

  getCurrentUser(): AuthenticatedUser | null {
    try {
      const raw = sessionStorage.getItem(DEMO_SESSION_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (
        parsed &&
        typeof parsed === 'object' &&
        typeof parsed.id === 'string' &&
        typeof parsed.fullName === 'string' &&
        parsed.id.trim()
      ) {
        return {
          id: parsed.id,
          fullName: parsed.fullName,
          email: typeof parsed.email === 'string' ? parsed.email : '',
          phone: typeof parsed.phone === 'string' ? parsed.phone : '',
          createdAt:
            typeof parsed.createdAt === 'string'
              ? parsed.createdAt
              : new Date().toISOString(),
        };
      }
      return null;
    } catch {
      return null;
    }
  },

  async signIn({ identifier, password }: SignInCredentials): Promise<AuthActionResult> {
    await new Promise((resolve) => window.setTimeout(resolve, 300));

    const cleanId = identifier.trim();
    if (!cleanId || !password) {
      return { ok: false, error: 'Please enter your email or phone number and password.' };
    }
    if (password.length < 6) {
      return { ok: false, error: 'Please enter a password of at least 6 characters.' };
    }

    const isPhone = !cleanId.includes('@');
    const user: AuthenticatedUser = {
      id: buildDemoUserId(cleanId),
      fullName: deriveNameFromIdentifier(cleanId),
      email: isPhone ? '' : cleanId.toLowerCase(),
      phone: isPhone ? cleanId : '',
      createdAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
    } catch {
      // Safe fallback in memory when storage is unavailable
    }

    return { ok: true, user };
  },

  async register({
    fullName,
    email,
    phone,
    password,
  }: RegisterCredentials): Promise<AuthActionResult> {
    await new Promise((resolve) => window.setTimeout(resolve, 350));

    if (!fullName.trim() || !email.trim() || !password) {
      return { ok: false, error: 'Please complete all required registration fields.' };
    }

    const user: AuthenticatedUser = {
      id: buildDemoUserId(email),
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      phone: phone.trim(),
      createdAt: new Date().toISOString(),
    };

    try {
      sessionStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(user));
    } catch {
      // Safe fallback when storage is unavailable
    }

    return { ok: true, user };
  },

  async signOut(): Promise<void> {
    try {
      sessionStorage.removeItem(DEMO_SESSION_KEY);
    } catch {
      // Ignore storage errors
    }
  },

  async requestPasswordReset(email: string): Promise<RecoveryRequestResult> {
    await new Promise((resolve) => window.setTimeout(resolve, 300));
    const cleanEmail = email.trim();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      return {
        ok: false,
        emailServiceConnected: false,
        message: 'Please enter a valid registered email address.',
      };
    }

    // Pre-Supabase prototype: do not claim an email was sent when no mail service is connected
    return {
      ok: false,
      emailServiceConnected: false,
      message:
        'Password recovery requests are prepared for email verification, but no email service is connected yet. No recovery email was sent.',
    };
  },

  async verifyRecoverySession(): Promise<{ status: RecoverySessionStatus; reason?: string }> {
    // Strictly never trust arbitrary URL query parameters as proof of a valid recovery session.
    // Once Supabase Auth is connected, listen for PASSWORD_RECOVERY / verified recovery token.
    return {
      status: 'invalid',
      reason:
        'This password recovery link cannot be verified because email recovery authentication is not active yet. Please return to Sign In.',
    };
  },

  async completePasswordReset(_newPassword: string): Promise<PasswordUpdateResult> {
    return {
      ok: false,
      message:
        'Password reset requires a verified recovery session from the authentication server. No password was modified.',
    };
  },
};
