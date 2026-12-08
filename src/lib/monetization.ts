export interface MonetizationConfig {
  ADSTERRA_BANNER_KEY: string;
  ADSTERRA_NATIVE_KEY: string;
  ADSTERRA_NATIVE_SCRIPT_URL?: string;
  CPA_LOCKER_BASE_URL: string;
  SYSTEME_REFERRAL_URL: string;
}

const modules = import.meta.glob<Partial<MonetizationConfig>>(
  '/src/config/monetization.ts',
  { eager: true }
);

const rawConfig: Partial<MonetizationConfig> =
  modules['/src/config/monetization.ts'] ?? {};

export const monetizationConfig: MonetizationConfig = {
  ADSTERRA_BANNER_KEY: rawConfig.ADSTERRA_BANNER_KEY ?? '',
  ADSTERRA_NATIVE_KEY: rawConfig.ADSTERRA_NATIVE_KEY ?? '',
  ADSTERRA_NATIVE_SCRIPT_URL: rawConfig.ADSTERRA_NATIVE_SCRIPT_URL,
  CPA_LOCKER_BASE_URL: rawConfig.CPA_LOCKER_BASE_URL ?? '',
  SYSTEME_REFERRAL_URL: rawConfig.SYSTEME_REFERRAL_URL ?? '',
};

/**
 * Builds the Gold VIP 4K CPA locker link, preserving any incoming ?ref=
 * query parameter on the current page as &aff_sub4=.
 */
export function buildCpaLockerUrl(baseUrl: string = monetizationConfig.CPA_LOCKER_BASE_URL): string {
  const trimmed = baseUrl.trim();
  if (!trimmed) return '';

  let ref = '';
  if (typeof window !== 'undefined') {
    try {
      ref = new URLSearchParams(window.location.search).get('ref')?.trim() ?? '';
    } catch {
      ref = '';
    }
  }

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
