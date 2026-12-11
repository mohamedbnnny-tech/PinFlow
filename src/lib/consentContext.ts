import { createContext } from 'react';

export const CONSENT_STORAGE_KEY = 'pinflow-cookie-consent';

export interface ConsentState {
  status: 'unset' | 'saved';
  essential: true;
  attribution: boolean;
  advertising: boolean;
  updatedAt?: string;
}

export interface ConsentContextValue {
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

export const DEFAULT_CONSENT: ConsentState = {
  status: 'unset',
  essential: true,
  attribution: false,
  advertising: false,
};

export const ConsentContext = createContext<ConsentContextValue>({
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
