import { useEffect, useMemo, useState } from 'react';
import { MONROVIA_COMMUNITIES } from '../data/devCatalog';
import {
  CustomerOrder,
  CustomerPreferences,
  CustomerProfile,
  DeliveryAddress,
} from '../types/marketplace';

const SESSION_STORAGE_KEY = 'kolo_phase1_customer_v1';
const ADDRESSES_STORAGE_KEY = 'kolo_customer_addresses_v1';
const PREFERENCES_STORAGE_KEY = 'kolo_customer_prefs_v1';

const DEFAULT_PREFERENCES: CustomerPreferences = {
  orderUpdates: true,
  smsDeliveryAlerts: true,
  newArrivalsAndOffers: false,
};

export function deriveFirstName(fullName?: string, legacyFirstName?: string): string | undefined {
  const cleanFull = fullName?.trim();
  if (cleanFull) {
    return cleanFull.split(/\s+/)[0];
  }
  const cleanLegacy = legacyFirstName?.trim();
  return cleanLegacy || undefined;
}

function normalizeCustomerRecord(rawObj: unknown): CustomerProfile | null {
  if (!rawObj || typeof rawObj !== 'object') return null;
  const obj = rawObj as Record<string, unknown>;
  const legacyFirst = typeof obj.firstName === 'string' ? obj.firstName.trim() : '';
  const storedFull = typeof obj.fullName === 'string' ? obj.fullName.trim() : '';
  const resolvedFull = storedFull || legacyFirst;
  if (!resolvedFull) return null;

  return {
    fullName: resolvedFull,
    firstName: deriveFirstName(resolvedFull, legacyFirst),
    email: typeof obj.email === 'string' ? obj.email.trim() : '',
    phone: typeof obj.phone === 'string' ? obj.phone.trim() : '',
    avatarUrl: typeof obj.avatarUrl === 'string' && obj.avatarUrl ? obj.avatarUrl : undefined,
    createdAt:
      typeof obj.createdAt === 'string' && obj.createdAt
        ? obj.createdAt
        : new Date().toISOString(),
    community:
      typeof obj.community === 'string' && obj.community.trim()
        ? obj.community.trim()
        : MONROVIA_COMMUNITIES[0],
    deliveryAddress:
      typeof obj.deliveryAddress === 'string' ? obj.deliveryAddress.trim() : '',
  };
}

function loadInitialAddresses(initialProfile: CustomerProfile | null): DeliveryAddress[] {
  try {
    const raw = localStorage.getItem(ADDRESSES_STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        return parsed.filter(
          (item): item is DeliveryAddress =>
            !!item &&
            typeof item === 'object' &&
            typeof item.id === 'string' &&
            typeof item.recipientName === 'string' &&
            typeof item.streetLandmark === 'string'
        );
      }
    }
  } catch {
    // Fall back to legacy profile migration below
  }

  // Migrate legacy single-address fields from kologuest/profile storage cleanly
  if (initialProfile && (initialProfile.deliveryAddress || initialProfile.community)) {
    return [
      {
        id: 'addr-default-migrated',
        label: 'Primary Monrovia Address',
        recipientName: initialProfile.fullName,
        phone: initialProfile.phone || '+231 ',
        county: 'Montserrado',
        cityOrCommunity: initialProfile.community || MONROVIA_COMMUNITIES[0],
        streetLandmark: initialProfile.deliveryAddress || 'Street / landmark to be added',
        directions: '',
        isDefault: true,
        updatedAt: initialProfile.createdAt,
      },
    ];
  }

  return [];
}

function loadInitialPreferences(): CustomerPreferences {
  try {
    const raw = localStorage.getItem(PREFERENCES_STORAGE_KEY);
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
 * Device-local customer profile, delivery addresses, preferences, and synced-ready orders state.
 * Never fabricates login tokens, fake orders, or stores passwords.
 */
export function useCustomerSession() {
  const [customer, setCustomer] = useState<CustomerProfile | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      return normalizeCustomerRecord(JSON.parse(raw));
    } catch {
      return null;
    }
  });

  const [addresses, setAddresses] = useState<DeliveryAddress[]>(() =>
    loadInitialAddresses(customer)
  );

  const [preferences, setPreferences] = useState<CustomerPreferences>(loadInitialPreferences);

  // Orders are strictly empty until Supabase & payment checkout are enabled
  const [orders] = useState<CustomerOrder[]>([]);

  useEffect(() => {
    try {
      if (customer) {
        localStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(customer));
      } else {
        localStorage.removeItem(SESSION_STORAGE_KEY);
      }
    } catch {
      // Ignore storage errors
    }
  }, [customer]);

  useEffect(() => {
    try {
      localStorage.setItem(ADDRESSES_STORAGE_KEY, JSON.stringify(addresses));
    } catch {
      // Ignore storage errors
    }
  }, [addresses]);

  useEffect(() => {
    try {
      localStorage.setItem(PREFERENCES_STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Ignore storage errors
    }
  }, [preferences]);

  const defaultAddress = useMemo(
    () => addresses.find((a) => a.isDefault) ?? addresses[0] ?? null,
    [addresses]
  );

  const displayFirstName = useMemo(
    () => deriveFirstName(customer?.fullName, customer?.firstName),
    [customer]
  );

  const saveProfileDetails = (input: SaveProfileInput) => {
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
      createdAt: prev?.createdAt ?? now,
      community: cleanCommunity,
      deliveryAddress: cleanStreet,
    }));

    // Keep default delivery address synchronized when street or area is provided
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
    const now = new Date().toISOString();
    const cleanId = input.id ?? `addr-${Date.now()}`;

    setAddresses((prev) => {
      const shouldBeDefault = input.isDefault || prev.length === 0;
      const exists = prev.some((a) => a.id === cleanId);

      const updatedList = exists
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

      return updatedList;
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
    setAddresses((prev) => {
      const remaining = prev.filter((a) => a.id !== id);
      if (remaining.length > 0 && !remaining.some((a) => a.isDefault)) {
        remaining[0] = { ...remaining[0], isDefault: true };
      }
      return remaining;
    });
  };

  const setDefaultAddress = (id: string) => {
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
    setPreferences((prev) => ({ ...prev, ...next }));
  };

  const clearDeviceSession = () => {
    setCustomer(null);
    setAddresses([]);
    setPreferences(DEFAULT_PREFERENCES);
    try {
      localStorage.removeItem(SESSION_STORAGE_KEY);
      localStorage.removeItem(ADDRESSES_STORAGE_KEY);
      localStorage.removeItem(PREFERENCES_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  return {
    customer,
    displayFirstName,
    hasSavedProfile: !!customer,
    addresses,
    defaultAddress,
    preferences,
    orders,
    saveProfileDetails,
    upsertAddress,
    deleteAddress,
    setDefaultAddress,
    updatePreferences,
    clearDeviceSession,
  };
}
