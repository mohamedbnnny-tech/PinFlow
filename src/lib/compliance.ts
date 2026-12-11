export type LegalRouteId =
  | 'privacy'
  | 'terms'
  | 'cookies'
  | 'payout-policy'
  | 'dmca'
  | 'contact'
  | 'data-deletion';

export const BUSINESS_IDENTITY = {
  networkName: 'SaveAll Network',
  productName: 'PinFlow',
  supportEmail: 'support@savealltools.com',
  dmcaEmail: 'dmca@savealltools.network',
  effectiveDate: 'December 11, 2026',
} as const;

export const LEGAL_ROUTES: Record<LegalRouteId, { path: string; label: string }> = {
  privacy: { path: '/privacy', label: 'Privacy Policy' },
  terms: { path: '/terms', label: 'Terms of Service' },
  cookies: { path: '/cookies', label: 'Cookie Policy' },
  'payout-policy': { path: '/payout-policy', label: 'Refund & Payout Policy' },
  dmca: { path: '/dmca', label: 'DMCA / Disclaimer' },
  contact: { path: '/contact', label: 'Contact & Support' },
  'data-deletion': { path: '/data-deletion', label: 'Data Deletion' },
};

const PATH_TO_ROUTE: Record<string, LegalRouteId> = {
  '/privacy': 'privacy',
  '/terms': 'terms',
  '/cookies': 'cookies',
  '/payout-policy': 'payout-policy',
  '/refund-policy': 'payout-policy',
  '/dmca': 'dmca',
  '/disclaimer': 'dmca',
  '/contact': 'contact',
  '/data-deletion': 'data-deletion',
};

export function resolveLegalRouteFromPath(pathname: string): LegalRouteId | null {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  return PATH_TO_ROUTE[normalized] ?? null;
}

export const OPEN_LEGAL_EVENT = 'pinflow:open-legal-page';

export function navigateToLegalPage(routeId: LegalRouteId): void {
  if (typeof window === 'undefined') return;
  const targetPath = LEGAL_ROUTES[routeId].path;
  if (window.location.pathname !== targetPath) {
    window.history.pushState({ legalRoute: routeId }, '', targetPath);
  }
  window.dispatchEvent(new CustomEvent<LegalRouteId>(OPEN_LEGAL_EVENT, { detail: routeId }));
}
