import React from 'react';
import { WifiOff } from 'lucide-react';
import { useOnlineStatus } from '../../hooks/useOnlineStatus';

/**
 * Offline Connection Banner
 * Ensures customers never mistake cached Phase 1 catalog data for live stock updates when offline.
 */
export const OfflineIndicator: React.FC = () => {
  const isOnline = useOnlineStatus();

  if (isOnline) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-20 md:bottom-4 left-4 right-4 md:left-auto md:right-6 z-50 max-w-md rounded-xl bg-[#071B3A] text-white px-4 py-3 shadow-lg border border-white/10 flex items-center gap-3"
    >
      <WifiOff className="w-4 h-4 text-[#BF0A30] shrink-0" />
      <p className="text-xs leading-snug">
        You are currently offline. Saved pages are visible, but live stock availability cannot be confirmed until connection returns.
      </p>
    </div>
  );
};
