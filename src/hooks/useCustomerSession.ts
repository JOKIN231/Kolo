import { useCallback, useEffect, useMemo, useState } from 'react';
import { MONROVIA_COMMUNITIES } from '../data/devCatalog';
import {
  AuthenticatedUser,
  AuthStatus,
  demoAuthAdapter,
  RegisterCredentials,
  SignInCredentials,
} from '../services/authAdapter';
import {
  CustomerOrder,
  CustomerPreferences,
  CustomerProfile,
  DeliveryAddress,
} from '../types/marketplace';

const DEFAULT_PREFERENCES: CustomerPreferences = {
  orderUpdates: true,
  smsDeliveryAlerts: true,
  newArrivalsAndOffers: false,
};

function getProfileKey(userId: string) {
  return `kolo_account_profile_v2_${userId}`;
}

function getAddressesKey(userId: string) {
  return `kolo_account_addresses_v2_${userId}`;
}

function getPreferencesKey(userId: string) {
  return `kolo_account_prefs_v2_${userId}`;
}

export function deriveFirstName(fullName?: string, legacyFirstName?: string): string | undefined {
  const cleanFull = fullName?.trim();
  if (cleanFull) {
    return cleanFull.split(/\s+/)[0];
  }
  const cleanLegacy = legacyFirstName?.trim();
  return cleanLegacy || undefined;
}

function loadProfileForUser(user: AuthenticatedUser): CustomerProfile {
  try {
    const raw = localStorage.getItem(getProfileKey(user.id));
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        const fullName =
          typeof parsed.fullName === 'string' && parsed.fullName.trim()
            ? parsed.fullName.trim()
            : user.fullName;
        return {
          fullName,
          firstName: deriveFirstName(fullName),
          email:
            typeof parsed.email === 'string' && parsed.email.trim()
              ? parsed.email.trim()
              : user.email,
          phone:
            typeof parsed.phone === 'string' && parsed.phone.trim()
              ? parsed.phone.trim()
              : user.phone,
          avatarUrl:
            typeof parsed.avatarUrl === 'string' && parsed.avatarUrl
              ? parsed.avatarUrl
              : undefined,
          createdAt:
            typeof parsed.createdAt === 'string' && parsed.createdAt
              ? parsed.createdAt
              : user.createdAt,
          community:
            typeof parsed.community === 'string' && parsed.community.trim()
              ? parsed.community.trim()
              : MONROVIA_COMMUNITIES[0],
          deliveryAddress:
            typeof parsed.deliveryAddress === 'string'
              ? parsed.deliveryAddress.trim()
              : '',
        };
      }
    }
  } catch {
    // Fall back to authenticated user metadata
  }

  return {
    fullName: user.fullName,
    firstName: deriveFirstName(user.fullName),
    email: user.email,
    phone: user.phone,
    createdAt: user.createdAt,
    community: MONROVIA_COMMUNITIES[0],
    deliveryAddress: '',
  };
}

function loadAddressesForUser(userId: string): DeliveryAddress[] {
  try {
    const raw = localStorage.getItem(getAddressesKey(userId));
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DeliveryAddress =>
        !!item &&
        typeof item === 'object' &&
        typeof item.id === 'string' &&
        typeof item.recipientName === 'string' &&
        typeof item.streetLandmark === 'string'
    );
  } catch {
    return [];
  }
}

function loadPreferencesForUser(userId: string): CustomerPreferences {
  try {
    const raw = localStorage.getItem(getPreferencesKey(userId));
    if (!raw) return DEFAULT_PREFERENCES;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object') return DEFAULT_PREFERENCES;
    return {
      orderUpdates:
        typeof parsed.orderUpdates === 'boolean'
          ? parsed.orderUpdates
          : DEFAULT_PREFERENCES.orderUpdates,
      smsDeliveryAlerts:
        typeof parsed.smsDeliveryAlerts === 'boolean'
          ? parsed.smsDeliveryAlerts
          : DEFAULT_PREFERENCES.smsDeliveryAlerts,
      newArrivalsAndOffers:
        typeof parsed.newArrivalsAndOffers === 'boolean'
          ? parsed.newArrivalsAndOffers
          : DEFAULT_PREFERENCES.newArrivalsAndOffers,
    };
  } catch {
    return DEFAULT_PREFERENCES;
  }
}

export interface SaveProfileInput {
  fullName: string;
  email: string;
  phone: string;
  avatarUrl?: string;
  community: string;
  deliveryAddress: string;
}

export interface UpsertAddressInput {
  id?: string;
  label?: string;
  recipientName: string;
  phone: string;
  county: string;
  cityOrCommunity: string;
  streetLandmark: string;
  directions?: string;
  isDefault: boolean;
}

/**
 * Centralized customer authentication & account state.
 * Strictly separates Guest (`authStatus === 'guest'`) from Authenticated (`authStatus === 'authenticated'`).
 * Account-scoped data (profile, addresses, preferences, orders) is only loaded/writable when authenticated.
 */
export function useCustomerSession() {
  const [authUser, setAuthUser] = useState<AuthenticatedUser | null>(() =>
    demoAuthAdapter.getCurrentUser()
  );

  const authStatus: AuthStatus = authUser ? 'authenticated' : 'guest';
  const isAuthenticated = authStatus === 'authenticated';

  const [customer, setCustomer] = useState<CustomerProfile | null>(() =>
    authUser ? loadProfileForUser(authUser) : null
  );

  const [addresses, setAddresses] = useState<DeliveryAddress[]>(() =>
    authUser ? loadAddressesForUser(authUser.id) : []
  );

  const [preferences, setPreferences] = useState<CustomerPreferences>(() =>
    authUser ? loadPreferencesForUser(authUser.id) : DEFAULT_PREFERENCES
  );

  // Orders are strictly empty until Supabase & payment checkout are enabled
  const [orders] = useState<CustomerOrder[]>([]);

  // Synchronize account-scoped data whenever authenticated user changes
  useEffect(() => {
    if (!authUser) {
      setCustomer(null);
      setAddresses([]);
      setPreferences(DEFAULT_PREFERENCES);
      return;
    }

    const loadedProfile = loadProfileForUser(authUser);
    const loadedAddresses = loadAddressesForUser(authUser.id);
    const loadedPrefs = loadPreferencesForUser(authUser.id);

    setCustomer(loadedProfile);
    setAddresses(loadedAddresses);
    setPreferences(loadedPrefs);
  }, [authUser]);

  // Persist authenticated profile edits (strictly gated on authUser)
  useEffect(() => {
    if (!authUser || !customer) return;
    try {
      localStorage.setItem(getProfileKey(authUser.id), JSON.stringify(customer));
    } catch {
      // Ignore storage errors
    }
  }, [authUser, customer]);

  useEffect(() => {
    if (!authUser) return;
    try {
      localStorage.setItem(getAddressesKey(authUser.id), JSON.stringify(addresses));
    } catch {
      // Ignore storage errors
    }
  }, [authUser, addresses]);

  useEffect(() => {
    if (!authUser) return;
    try {
      localStorage.setItem(getPreferencesKey(authUser.id), JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [authUser, preferences]);

  const defaultAddress = useMemo(
    () => (isAuthenticated ? addresses.find((a) => a.isDefault) ?? addresses[0] ?? null : null),
    [addresses, isAuthenticated]
  );

  const displayFirstName = useMemo(
    () => (isAuthenticated ? deriveFirstName(customer?.fullName, customer?.firstName) : undefined),
    [customer, isAuthenticated]
  );

  const signInWithCredentials = useCallback(async (credentials: SignInCredentials) => {
    const result = await demoAuthAdapter.signIn(credentials);
    if (result.ok && result.user) {
      setAuthUser(result.user);
    }
    return result;
  }, []);

  const registerWithCredentials = useCallback(async (credentials: RegisterCredentials) => {
    const result = await demoAuthAdapter.register(credentials);
    if (result.ok && result.user) {
      setAuthUser(result.user);
    }
    return result;
  }, []);

  const signOut = useCallback(async () => {
    await demoAuthAdapter.signOut();
    setAuthUser(null);
  }, []);

  const deleteAccountPrototypeData = useCallback(async () => {
    const targetId = authUser?.id;
    await demoAuthAdapter.signOut();
    setAuthUser(null);
    if (targetId) {
      try {
        localStorage.removeItem(getProfileKey(targetId));
        localStorage.removeItem(getAddressesKey(targetId));
        localStorage.removeItem(getPreferencesKey(targetId));
        localStorage.removeItem(`kolo_account_cart_v1_${targetId}`);
      } catch {
        // Ignore storage errors
      }
    }
  }, [authUser]);

  const saveProfileDetails = (input: SaveProfileInput) => {
    if (!authUser) return;
    const cleanFullName = input.fullName.trim();
    if (!cleanFullName) return;

    const now = new Date().toISOString();
    const cleanCommunity = input.community.trim() || MONROVIA_COMMUNITIES[0];
    const cleanStreet = input.deliveryAddress.trim();
    const cleanPhone = input.phone.trim();

    setCustomer((prev) => ({
      fullName: cleanFullName,
      firstName: deriveFirstName(cleanFullName, prev?.firstName),
      email: input.email.trim(),
      phone: cleanPhone,
      avatarUrl: input.avatarUrl,
      createdAt: prev?.createdAt ?? authUser.createdAt ?? now,
      community: cleanCommunity,
      deliveryAddress: cleanStreet,
    }));

    if (cleanStreet || cleanCommunity) {
      setAddresses((prev) => {
        const existingDefault = prev.find((a) => a.isDefault) ?? prev[0];
        if (existingDefault) {
          return prev.map((addr) =>
            addr.id === existingDefault.id
              ? {
                  ...addr,
                  recipientName: cleanFullName,
                  phone: cleanPhone || addr.phone,
                  cityOrCommunity: cleanCommunity,
                  streetLandmark: cleanStreet || addr.streetLandmark,
                  updatedAt: now,
                }
              : addr
          );
        }
        return [
          {
            id: `addr-${Date.now()}`,
            label: 'Primary Delivery',
            recipientName: cleanFullName,
            phone: cleanPhone,
            county: 'Montserrado',
            cityOrCommunity: cleanCommunity,
            streetLandmark: cleanStreet,
            directions: '',
            isDefault: true,
            updatedAt: now,
          },
        ];
      });
    }
  };

  const upsertAddress = (input: UpsertAddressInput) => {
    if (!authUser) return;
    const now = new Date().toISOString();
    const cleanId = input.id ?? `addr-${Date.now()}`;

    setAddresses((prev) => {
      const shouldBeDefault = input.isDefault || prev.length === 0;
      const exists = prev.some((a) => a.id === cleanId);

      return exists
        ? prev.map((a) =>
            a.id === cleanId
              ? {
                  ...a,
                  label: input.label?.trim() || undefined,
                  recipientName: input.recipientName.trim(),
                  phone: input.phone.trim(),
                  county: input.county.trim() || 'Montserrado',
                  cityOrCommunity: input.cityOrCommunity.trim(),
                  streetLandmark: input.streetLandmark.trim(),
                  directions: input.directions?.trim() || undefined,
                  isDefault: shouldBeDefault,
                  updatedAt: now,
                }
              : shouldBeDefault
              ? { ...a, isDefault: false }
              : a
          )
        : [
            ...(shouldBeDefault ? prev.map((a) => ({ ...a, isDefault: false })) : prev),
            {
              id: cleanId,
              label: input.label?.trim() || undefined,
              recipientName: input.recipientName.trim(),
              phone: input.phone.trim(),
              county: input.county.trim() || 'Montserrado',
              cityOrCommunity: input.cityOrCommunity.trim(),
              streetLandmark: input.streetLandmark.trim(),
              directions: input.directions?.trim() || undefined,
              isDefault: shouldBeDefault,
              updatedAt: now,
            },
          ];
    });

    if (input.isDefault) {
      setCustomer((prev) =>
        prev
          ? {
              ...prev,
              community: input.cityOrCommunity.trim() || prev.community,
              deliveryAddress: input.streetLandmark.trim() || prev.deliveryAddress,
            }
          : prev
      );
    }
  };

  const deleteAddress = (id: string) => {
    if (!authUser) return;
    setAddresses((prev) => {
      const remaining = prev.filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return remaining;
    });
  };

  const setDefaultAddress = (id: string) => {
    if (!authUser) return;
    setAddresses((prev) => {
      const target = prev.find((a) => a.id === id);
      if (target) {
        setCustomer((curr) =>
          curr
            ? {
                ...curr,
                community: target.cityOrCommunity,
                deliveryAddress: target.streetLandmark,
              }
            : curr
        );
      }
      return prev.map((a) => ({ ...a, isDefault: a.id === id }));
    });
  };

  const updatePreferences = (next: Partial<CustomerPreferences>) => {
    if (!authUser) return;
    setPreferences((prev) => ({ ...prev, ...next }));
  };

  return {
    authStatus,
    authUser,
    isAuthenticated,
    authProvider: demoAuthAdapter.providerName,
    customer,
    displayFirstName,
    addresses,
    defaultAddress,
    preferences,
    orders,
    signInWithCredentials,
    registerWithCredentials,
    signOut,
    deleteAccountPrototypeData,
    saveProfileDetails,
    upsertAddress,
    deleteAddress,
    setDefaultAddress,
    updatePreferences,
  };
}
