import { PinFlowBrushWord, PinFlowIcon } from '@/components/PinFlowLogo';
import { SAVEALL_TOOLS } from '@/data/saveAllNetwork';
import {
  BUSINESS_IDENTITY,
  LEGAL_ROUTES,
  navigateToLegalPage,
  type LegalRouteId,
} from '@/lib/compliance';
import { useConsent } from '@/hooks/useConsent';
import { useI18n } from '@/hooks/useI18n';
import { appendReferralParam } from '@/lib/monetization';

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
  const { consent, openPreferences } = useConsent();
  const { t } = useI18n();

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
              {t.nav.downloader}
            </a>
            <a href="#how-it-works" className="hover:text-ink transition-colors">
              {t.nav.howItWorks}
            </a>
            <a href="#faq" className="hover:text-ink transition-colors">
              {t.nav.faq}
            </a>
            <a href="#guides" className="hover:text-ink transition-colors">
              {t.nav.guides}
            </a>
            <a href="/sitemap.xml" className="hover:text-ink transition-colors">
              Sitemap
            </a>
          </nav>
        </div>

        {/* Cross-Linked SaveAll Network Tools */}
        <nav
          aria-label={t.footer.siblingLabel}
          className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 border-t border-black/5 dark:border-white/5 pt-6 text-xs text-ink-muted"
        >
          <span className="font-bold tracking-wider uppercase text-[11px] text-ink">
            {t.footer.siblingLabel}:
          </span>
          {SAVEALL_TOOLS.map((tool) => (
            <a
              key={tool.id}
              href={tool.current ? '#top' : appendReferralParam(tool.baseUrl, consent.attribution)}
              target={tool.current ? undefined : '_blank'}
              rel={tool.current ? undefined : 'noopener noreferrer'}
              className={`rounded-full px-2.5 py-1 transition-colors ${
                tool.current
                  ? 'bg-brand/12 font-semibold text-brand dark:bg-brand/25 dark:text-brand-soft'
                  : 'hover:text-ink'
              }`}
            >
              {tool.name}
            </a>
          ))}
        </nav>

        {/* Legal, Compliance, Contact & Privacy Controls */}
        <nav
          aria-label="Legal and compliance navigation"
          className="mt-5 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 border-t border-black/5 dark:border-white/5 pt-5 text-xs font-medium text-ink-muted"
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
            {t.footer.cookieSettings}
          </button>
        </nav>

        <p
          data-testid="footer-disclaimer"
          className="mx-auto mt-5 max-w-4xl border-t border-black/5 dark:border-white/5 pt-5 text-center text-[11px] leading-relaxed text-ink-muted"
        >
          {t.footer.disclaimer}
        </p>

        <div className="mt-4 flex flex-col items-center justify-between gap-2 text-center text-xs text-ink-muted sm:flex-row sm:text-left">
          <p>
            &copy; {new Date().getFullYear()} {BUSINESS_IDENTITY.networkName} ({BUSINESS_IDENTITY.productName}) · {t.footer.legalSummary}
          </p>
          <p className="tabular-nums">
            <a
              href={`mailto:${BUSINESS_IDENTITY.supportEmail}`}
              className="hover:text-ink underline underline-offset-2"
            >
              {BUSINESS_IDENTITY.supportEmail}
            </a>{' '}
            · DMCA:{' '}
            <a
              href={`mailto:${BUSINESS_IDENTITY.dmcaEmail}`}
              className="hover:text-ink underline underline-offset-2"
            >
              {BUSINESS_IDENTITY.dmcaEmail}
            </a>{' '}
            · {buildVersion}
          </p>
        </div>
      </div>
    </footer>
  );
}
