import { useEffect, useState } from 'react';
import { CustomerProfile } from '../types/marketplace';

const SESSION_STORAGE_KEY = 'kolo_phase1_customer_v1';

/**
 * Phase 1 Local Customer Profile Preview
 * Defaults to null (Guest) so invented customer names are never displayed automatically.
 */
export function useCustomerSession() {
  const [customer, setCustomer] = useState<CustomerProfile | null>(() => {
    try {
      const raw = localStorage.getItem(SESSION_STORAGE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed.firstName === 'string' && parsed.firstName.trim()
        ? parsed
        : null;
    } catch {
      return null;
    }
  });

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

  const signInLocalPreview = (profile: CustomerProfile) => {
    setCustomer({
      ...profile,
      firstName: profile.firstName.trim(),
      fullName: profile.fullName.trim(),
    });
  };

  const signOutLocalPreview = () => {
    setCustomer(null);
  };

  return {
    customer,
    isSignedIn: !!customer,
    signInLocalPreview,
    signOutLocalPreview,
  };
}
