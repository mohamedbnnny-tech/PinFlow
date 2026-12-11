const TRACKING_PARAMS = new Set([
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_term',
  'utm_content',
  'fbclid',
  'gclid',
  'igshid',
  'igsh',
  's',
  't',
  'ref',
  'epik',
  'sender',
  'share_app_id',
  '_r',
]);

const KNOWN_SOCIAL_SHORT_HOSTS = [
  'vm.tiktok.com',
  'vt.tiktok.com',
  'm.facebook.com',
  'fb.watch',
  't.co',
  'pin.it',
  'instagr.am',
];

function isPrivateHostname(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^\[|\]$/g, '');
  if (!host) return true;
  if (
    host === 'localhost' ||
    host === '0.0.0.0' ||
    host === '::1' ||
    host.endsWith('.local') ||
    host.endsWith('.internal')
  ) {
    return true;
  }
  const v4 = host.match(/^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/);
  if (v4) {
    const [, a, b] = v4.map(Number);
    if (a === 10 || a === 127 || a === 0) return true;
    if (a === 169 && b === 254) return true;
    if (a === 172 && b >= 16 && b <= 31) return true;
    if (a === 192 && b === 168) return true;
  }
  return /^(fc|fd|fe80)/i.test(host);
}

export interface SanitizedUrlResult {
  valid: boolean;
  normalizedUrl: string;
  isPinterest: boolean;
  isOtherSocialHost: boolean;
}

/**
 * Normalizes shortened/mobile social links, upgrades HTTP -> HTTPS, blocks SSRF hosts,
 * strips tracking query params, and validates Pinterest hosts safely.
 */
export function sanitizeAndValidatePinUrl(rawInput: string): SanitizedUrlResult {
  const trimmed = rawInput.trim();
  if (!trimmed || trimmed.length > 2048) {
    return { valid: false, normalizedUrl: '', isPinterest: false, isOtherSocialHost: false };
  }

  const withProtocol = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(withProtocol);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return { valid: false, normalizedUrl: '', isPinterest: false, isOtherSocialHost: false };
    }
    parsed.protocol = 'https:';

    if (parsed.username || parsed.password || isPrivateHostname(parsed.hostname)) {
      return { valid: false, normalizedUrl: '', isPinterest: false, isOtherSocialHost: false };
    }

    // Normalize common mobile subdomains cleanly
    let host = parsed.hostname.toLowerCase();
    if (host.startsWith('m.pinterest.')) {
      host = host.replace(/^m\./, 'www.');
      parsed.hostname = host;
    }

    // Strip known tracking query parameters
    for (const key of Array.from(parsed.searchParams.keys())) {
      if (TRACKING_PARAMS.has(key.toLowerCase())) {
        parsed.searchParams.delete(key);
      }
    }

    const isPinterest =
      host === 'pin.it' ||
      host.endsWith('.pin.it') ||
      host === 'pinterest.com' ||
      host.endsWith('.pinterest.com') ||
      /^([a-z]{2}\.)?pinterest\.[a-z.]{2,}$/i.test(host);

    const isOtherSocialHost =
      !isPinterest &&
      KNOWN_SOCIAL_SHORT_HOSTS.some((h) => host === h || host.endsWith(`.${h}`));

    return {
      valid: isPinterest,
      normalizedUrl: parsed.toString(),
      isPinterest,
      isOtherSocialHost,
    };
  } catch {
    return { valid: false, normalizedUrl: '', isPinterest: false, isOtherSocialHost: false };
  }
}
