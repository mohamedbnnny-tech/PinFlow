import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { REFERRAL_STORAGE_KEY, syncReferralAttribution } from '@/lib/monetization';

export const CONSENT_STORAGE_KEY = 'pinflow-cookie-consent';

export interface ConsentState {
  status: 'unset' | 'saved';
  essential: true;
  attribution: boolean;
  advertising: boolean;
  updatedAt?: string;
}

interface ConsentContextValue {
  consent: ConsentState;
  showBanner: boolean;
  preferencesOpen: boolean;
  openPreferences: () => void;
  closePreferences: () => void;
  acceptAll: () => void;
  acceptEssentialOnly: () => void;
  savePreferences: (prefs: { attribution: boolean; advertising: boolean }) => void;
  purgeAllLocalData: () => void;
}

const DEFAULT_CONSENT: ConsentState = {
  status: 'unset',
  essential: true,
  attribution: false,
  advertising: false,
};

function loadInitialConsent(): ConsentState {
  if (typeof window === 'undefined') return DEFAULT_CONSENT;
  try {
    const raw = localStorage.getItem(CONSENT_STORAGE_KEY);
    if (!raw) return DEFAULT_CONSENT;
    const parsed = JSON.parse(raw) as Partial<ConsentState>;
    if (parsed.status === 'saved') {
      return {
        status: 'saved',
        essential: true,
        attribution: Boolean(parsed.attribution),
        advertising: Boolean(parsed.advertising),
        updatedAt: parsed.updatedAt,
      };
    }
  } catch {
    // ignore storage errors
  }
  return DEFAULT_CONSENT;
}

const ConsentContext = createContext<ConsentContextValue>({
  consent: DEFAULT_CONSENT,
  showBanner: true,
  preferencesOpen: false,
  openPreferences: () => {},
  closePreferences: () => {},
  acceptAll: () => {},
  acceptEssentialOnly: () => {},
  savePreferences: () => {},
  purgeAllLocalData: () => {},
});

export function ConsentProvider({ children }: { children: ReactNode }) {
  const [consent, setConsent] = useState<ConsentState>(loadInitialConsent);
  const [preferencesOpen, setPreferencesOpen] = useState(false);

  const persistConsent = useCallback((next: ConsentState) => {
    setConsent(next);
    try {
      localStorage.setItem(CONSENT_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    syncReferralAttribution(next.attribution);
  }, []);

  useEffect(() => {
    syncReferralAttribution(consent.attribution);
  }, [consent.attribution]);

  const acceptAll = useCallback(() => {
    persistConsent({
      status: 'saved',
      essential: true,
      attribution: true,
      advertising: true,
      updatedAt: new Date().toISOString(),
    });
    setPreferencesOpen(false);
  }, [persistConsent]);

  const acceptEssentialOnly = useCallback(() => {
    persistConsent({
      status: 'saved',
      essential: true,
      attribution: false,
      advertising: false,
      updatedAt: new Date().toISOString(),
    });
    setPreferencesOpen(false);
  }, [persistConsent]);

  const savePreferences = useCallback(
    ({ attribution, advertising }: { attribution: boolean; advertising: boolean }) => {
      persistConsent({
        status: 'saved',
        essential: true,
        attribution,
        advertising,
        updatedAt: new Date().toISOString(),
      });
      setPreferencesOpen(false);
    },
    [persistConsent]
  );

  const purgeAllLocalData = useCallback(() => {
    try {
      localStorage.removeItem(CONSENT_STORAGE_KEY);
      localStorage.removeItem(REFERRAL_STORAGE_KEY);
      localStorage.removeItem('pinflow-theme');
      sessionStorage.removeItem('pinflow-intro-seen');
      sessionStorage.removeItem('pinflow-install-banner-dismissed');
    } catch {
      // ignore storage errors
    }
    setConsent(DEFAULT_CONSENT);
    setPreferencesOpen(false);
  }, []);

  return (
    <ConsentContext.Provider
      value={{
        consent,
        showBanner: consent.status === 'unset',
        preferencesOpen,
        openPreferences: () => setPreferencesOpen(true),
        closePreferences: () => setPreferencesOpen(false),
        acceptAll,
        acceptEssentialOnly,
        savePreferences,
        purgeAllLocalData,
      }}
    >
      {children}
    </ConsentContext.Provider>
  );
}

export function useConsent() {
  return useContext(ConsentContext);
}
