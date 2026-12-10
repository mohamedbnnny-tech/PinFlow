import { PinFlowBrushWord, PinFlowIcon } from '@/components/PinFlowLogo';
import { BUSINESS_IDENTITY, LEGAL_ROUTES, navigateToLegalPage, type LegalRouteId } from '@/lib/compliance';
import { useConsent } from '@/lib/consent';

declare const __BUILD_VERSION__: string;

const FOOTER_LEGAL_LINKS: LegalRouteId[] = [
  'privacy',
  'terms',
  'cookies',
  'payout-policy',
  'dmca',
  'contact',
  'data-deletion',
];

export default function Footer() {
  const buildVersion = typeof __BUILD_VERSION__ !== 'undefined' ? __BUILD_VERSION__ : 'v1.0.0';
  const { openPreferences } = useConsent();

  return (
    <footer className="relative z-10 mt-24 border-t border-black/10 dark:border-white/10 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="liquid-glass flex h-8 w-8 items-center justify-center rounded-xl p-1">
              <PinFlowIcon className="h-full w-full" />
            </span>
            <PinFlowBrushWord size="sm" />
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-ink-muted"
          >
            <a href="#downloader" className="hover:text-ink transition-colors">
              Downloader
            </a>
            <a href="#how-it-works" className="hover:text-ink transition-colors">
              How It Works
            </a>
            <a href="#faq" className="hover:text-ink transition-colors">
              FAQ
            </a>
            <a href="#guides" className="hover:text-ink transition-colors">
              Guides
            </a>
            <a href="/sitemap.xml" className="hover:text-ink transition-colors">
              Sitemap
            </a>
          </nav>
        </div>

        {/* Legal, Compliance, Contact & Privacy Controls */}
        <nav
          aria-label="Legal and compliance navigation"
          className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-black/5 dark:border-white/5 pt-6 text-xs font-medium text-ink-muted"
        >
          {FOOTER_LEGAL_LINKS.map((id) => (
            <a
              key={id}
              href={LEGAL_ROUTES[id].path}
              onClick={(e) => {
                e.preventDefault();
                navigateToLegalPage(id);
              }}
              className="hover:text-ink transition-colors py-1"
            >
              {LEGAL_ROUTES[id].label}
            </a>
          ))}
          <button
            type="button"
            onClick={openPreferences}
            className="hover:text-ink transition-colors py-1 underline underline-offset-2"
          >
            Cookie Settings
          </button>
        </nav>

        <div className="mt-5 flex flex-col items-center justify-between gap-2 border-t border-black/5 dark:border-white/5 pt-5 text-center text-xs text-ink-muted sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_IDENTITY.networkName} ({BUSINESS_IDENTITY.productName}) · 100% Free Forever · 13+ Service / 18+ Payouts · Not affiliated with Pinterest.
          </p>
          <p className="tabular-nums">
            Support:{' '}
            <a
              href={`mailto:${BUSINESS_IDENTITY.supportEmail}`}
              className="hover:text-ink underline underline-offset-2"
            >
              {BUSINESS_IDENTITY.supportEmail}
            </a>{' '}
            · Build {buildVersion}
          </p>
        </div>
      </div>
    </footer>
  );
}
