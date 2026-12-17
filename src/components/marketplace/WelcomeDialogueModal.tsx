import React, { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, Search, X } from 'lucide-react';
import { KoloLogo } from '../brand/KoloLogo';

interface WelcomeDialogueModalProps {
  isOpen: boolean;
  customerFirstName?: string;
  onClose: () => void;
  onSelectBrand: (vendorId: string) => void;
  onSearchCatalog: () => void;
}

const GUEST_GREETINGS = ['Hi friend,', 'Hi dear,', 'Hey neighbor,', 'Hi stylish,'];
const GREETING_STORAGE_KEY = 'kolo_guest_greeting_index_v1';

const FEATURED_DIALOGUE_BRANDS = [
  {
    vendorId: 'vendor-zig-customized',
    name: 'Zig Customized',
    note: 'Tailored menswear & linen',
  },
  {
    vendorId: 'vendor-big-drip',
    name: 'Big Drip',
    note: 'Coastal streetwear & tees',
  },
  {
    vendorId: 'vendor-too-easy',
    name: 'Too Easy',
    note: 'Contemporary womenswear',
  },
];

function getNextAppOpenGreeting(): string {
  try {
    const raw = localStorage.getItem(GREETING_STORAGE_KEY);
    const prevIdx = raw !== null ? parseInt(raw, 10) : -1;
    const nextIdx = Number.isFinite(prevIdx) ? (prevIdx + 1) % GUEST_GREETINGS.length : 0;
    localStorage.setItem(GREETING_STORAGE_KEY, String(nextIdx));
    return GUEST_GREETINGS[nextIdx];
  } catch {
    return GUEST_GREETINGS[0];
  }
}

export const WelcomeDialogueModal: React.FC<WelcomeDialogueModalProps> = ({
  isOpen,
  customerFirstName,
  onClose,
  onSelectBrand,
  onSearchCatalog,
}) => {
  const [step, setStep] = useState<'market' | 'brand'>('market');
  const [comingSoonNotice, setComingSoonNotice] = useState<'Food' | 'Medicine' | null>(null);

  // Pick once per app launch so the greeting only changes when closing & reopening the app
  const sessionGuestGreeting = useMemo(() => getNextAppOpenGreeting(), []);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setStep('market');
        setComingSoonNotice(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const greetingLine = customerFirstName ? `Hi ${customerFirstName},` : sessionGuestGreeting;

  const handleClose = () => {
    setStep('market');
    setComingSoonNotice(null);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#071B3A]/60 backdrop-blur-xs p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-dialogue-title"
    >
      {/* Backdrop click closes */}
      <div className="absolute inset-0" onClick={handleClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-lg rounded-t-3xl sm:rounded-2xl bg-white p-6 sm:p-8 border border-[#E2E8F0] shadow-2xl">
        {/* Top bar with logo and X close button */}
        <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#F1F5F9]">
          <KoloLogo size="sm" />
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close shopping guide"
            className="min-w-[44px] min-h-[44px] -mr-2 flex items-center justify-center rounded-lg text-slate-500 hover:text-[#071B3A] hover:bg-slate-100 transition-colors focus-visible:outline-2 focus-visible:outline-[#002868]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Bold Greeting & Question */}
        <div className="mt-5 space-y-2">
          <p className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#002868] leading-[1.08]">
            {greetingLine}
          </p>

          {step === 'market' ? (
            <h2
              id="welcome-dialogue-title"
              className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#071B3A] leading-snug"
              style={{ textWrap: 'balance' }}
            >
              What are you shopping for today?
            </h2>
          ) : (
            <div className="space-y-1.5">
              <button
                type="button"
                onClick={() => {
                  setStep('market');
                  setComingSoonNotice(null);
                }}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#002868] hover:underline py-1"
              >
                <ArrowLeft className="w-3.5 h-3.5" />
                <span>Back</span>
              </button>
              <h2
                id="welcome-dialogue-title"
                className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#071B3A] leading-snug"
                style={{ textWrap: 'balance' }}
              >
                Do you have a specific brand in mind?
              </h2>
            </div>
          )}
        </div>

        {/* Step Options */}
        {step === 'market' ? (
          <div className="mt-6 space-y-3">
            <button
              type="button"
              onClick={() => {
                setComingSoonNotice(null);
                setStep('brand');
              }}
              className="w-full min-h-[58px] px-5 py-3.5 rounded-xl bg-[#002868] text-white flex items-center justify-between gap-4 hover:bg-[#071B3A] transition-colors text-left"
            >
              <div>
                <span className="block font-display text-base font-bold">Clothing</span>
                <span className="block text-xs text-white/80">
                  Monrovia fashion, footwear, bags &amp; accessories
                </span>
              </div>
              <ArrowRight className="w-5 h-5 shrink-0" />
            </button>

            <button
              type="button"
              onClick={() => setComingSoonNotice('Food')}
              aria-disabled="true"
              className="w-full min-h-[54px] px-5 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 flex items-center justify-between gap-4 hover:border-slate-300 transition-colors text-left"
            >
              <span className="font-display text-base font-bold text-[#071B3A]">Food</span>
              <span className="text-xs font-mono font-medium text-[#BF0A30]">Coming soon</span>
            </button>

            <button
              type="button"
              onClick={() => setComingSoonNotice('Medicine')}
              aria-disabled="true"
              className="w-full min-h-[54px] px-5 py-3 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] text-slate-600 flex items-center justify-between gap-4 hover:border-slate-300 transition-colors text-left"
            >
              <span className="font-display text-base font-bold text-[#071B3A]">Medicine</span>
              <span className="text-xs font-mono font-medium text-[#BF0A30]">Coming soon</span>
            </button>

            {comingSoonNotice && (
              <p role="status" className="text-xs text-slate-600 pt-1 leading-relaxed">
                <strong className="text-[#071B3A]">{comingSoonNotice}</strong> is coming soon in a future expansion. KOLO is launching first with Monrovia Fashion.
              </p>
            )}
          </div>
        ) : (
          <div className="mt-6 space-y-2.5">
            {FEATURED_DIALOGUE_BRANDS.map((brand) => (
              <button
                key={brand.vendorId}
                type="button"
                onClick={() => {
                  handleClose();
                  onSelectBrand(brand.vendorId);
                }}
                className="w-full min-h-[52px] px-4 py-3 rounded-xl border border-[#E2E8F0] bg-white hover:border-[#002868] hover:bg-[#002868]/5 transition-colors flex items-center justify-between gap-3 text-left"
              >
                <div>
                  <span className="block font-display text-base font-bold text-[#071B3A]">
                    {brand.name}
                  </span>
                  <span className="block text-xs text-slate-500">{brand.note}</span>
                </div>
                <ArrowRight className="w-4 h-4 text-[#002868] shrink-0" />
              </button>
            ))}

            <button
              type="button"
              onClick={() => {
                handleClose();
                onSearchCatalog();
              }}
              className="w-full min-h-[54px] px-4 py-3 rounded-xl bg-[#002868] text-white hover:bg-[#071B3A] transition-colors flex items-center justify-between gap-3 text-left"
            >
              <span className="font-display text-sm sm:text-base font-semibold">
                Not sure, but I’d like to search…
              </span>
              <Search className="w-4 h-4 shrink-0" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
