import {
  ADSTERRA_BANNER_KEY,
  ADSTERRA_NATIVE_KEY,
  CPA_LOCKER_BASE_URL,
  SYSTEME_REFERRAL_URL,
} from '@/config/monetization';

export const monetizationConfig = {
  ADSTERRA_BANNER_KEY,
  ADSTERRA_NATIVE_KEY,
  CPA_LOCKER_BASE_URL,
  SYSTEME_REFERRAL_URL,
} as const;

export const REFERRAL_STORAGE_KEY = 'pinflow-referral';
const THIRTY_DAYS_MS = 30 * 24 * 60 * 60 * 1000;

interface StoredReferral {
  ref: string;
  expiresAt: number;
}

function readUrlRef(): string {
  if (typeof window === 'undefined') return '';
  try {
    return new URLSearchParams(window.location.search).get('ref')?.trim() ?? '';
  } catch {
    return '';
  }
}

export function readStoredReferral(): string {
  if (typeof window === 'undefined') return '';
  try {
    const raw = localStorage.getItem(REFERRAL_STORAGE_KEY);
    if (!raw) return '';
    const parsed = JSON.parse(raw) as Partial<StoredReferral>;
    if (!parsed.ref || typeof parsed.expiresAt !== 'number' || Date.now() > parsed.expiresAt) {
      localStorage.removeItem(REFERRAL_STORAGE_KEY);
      return '';
    }
    return parsed.ref;
  } catch {
    return '';
  }
}

/**
 * Stores incoming ?ref= parameter in localStorage for 30 days ONLY when referral attribution
 * consent is granted; removes stored attribution if consent is withdrawn.
 */
export function syncReferralAttribution(allowed: boolean): void {
  if (typeof window === 'undefined') return;
  if (!allowed) {
    try {
      localStorage.removeItem(REFERRAL_STORAGE_KEY);
    } catch {
      // ignore storage errors
    }
    return;
  }

  const refFromUrl = readUrlRef();
  if (!refFromUrl) return;

  try {
    const payload: StoredReferral = {
      ref: refFromUrl,
      expiresAt: Date.now() + THIRTY_DAYS_MS,
    };
    localStorage.setItem(REFERRAL_STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // ignore storage errors
  }
}

/**
 * Builds the Gold VIP 4K CPA locker link, preserving incoming ?ref=
 * (or consented 30-day stored referral) as &aff_sub4=.
 */
export function buildCpaLockerUrl(
  baseUrl: string = monetizationConfig.CPA_LOCKER_BASE_URL,
  allowStoredAttribution = false
): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return '';

  const ref = readUrlRef() || (allowStoredAttribution ? readStoredReferral() : '');
  if (!ref) return trimmed;

  try {
    const parsed = new URL(trimmed);
    parsed.searchParams.set('aff_sub4', ref);
    return parsed.toString();
  } catch {
    const separator = trimmed.includes('?') ? '&' : '?';
    return `${trimmed}${separator}aff_sub4=${encodeURIComponent(ref)}`;
  }
}
