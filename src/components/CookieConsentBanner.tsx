import { useEffect, useState } from 'react';
import { Cookie, ShieldCheck, SlidersHorizontal, X } from 'lucide-react';
import { useConsent } from '@/hooks/useConsent';
import { useI18n } from '@/hooks/useI18n';
import { navigateToLegalPage } from '@/lib/compliance';
import { REFERRAL_STORAGE_KEY } from '@/lib/monetization';

export default function CookieConsentBanner() {
  const { t } = useI18n();
  const {
    consent,
    showBanner,
    preferencesOpen,
    openPreferences,
    closePreferences,
    acceptAll,
    acceptEssentialOnly,
    savePreferences,
  } = useConsent();

  const [attribution, setAttribution] = useState(consent.attribution);
  const [advertising, setAdvertising] = useState(consent.advertising);

  useEffect(() => {
    setAttribution(consent.attribution);
    setAdvertising(consent.advertising);
  }, [consent.attribution, consent.advertising, preferencesOpen]);

  useEffect(() => {
    if (!preferencesOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePreferences();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [preferencesOpen, closePreferences]);

  if (!showBanner && !preferencesOpen) return null;

  return (
    <aside
      aria-label="Cookie and privacy consent"
      className="fixed inset-x-3 bottom-20 z-40 mx-auto max-w-4xl md:bottom-4"
    >
      <div className="liquid-glass liquid-specular rounded-3xl p-4 sm:p-5">
        {preferencesOpen ? (
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-soft">
                  <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                </span>
                <div>
                  <h2 className="text-sm font-bold text-ink">{t.cookie.managePrefs}</h2>
                  <p className="text-xs text-ink-muted">
                    Choose which optional browser storage categories PinFlow may use.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={closePreferences}
                aria-label="Close cookie preferences"
                className="glass-pill-btn h-11 w-11 shrink-0 text-ink-muted hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 grid gap-2.5 sm:grid-cols-3">
              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-3">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-ink">Essential Storage</span>
                  <span className="status-success-badge rounded-full px-2 py-0.5 text-[11px] font-semibold">
                    Always On
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Saves your dark/light theme, language choice, and consent record cleanly.
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-3">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="consent-attr-switch"
                    className="text-xs font-bold text-ink cursor-pointer"
                  >
                    30-Day Referral Attribution
                  </label>
                  <button
                    id="consent-attr-switch"
                    type="button"
                    role="switch"
                    aria-checked={attribution}
                    aria-label="Toggle 30-day referral attribution storage"
                    onClick={() => setAttribution((v) => !v)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                      attribution
                        ? 'border-brand bg-brand'
                        : 'border-black/15 dark:border-white/20 bg-black/10 dark:bg-white/10'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-surface shadow transition-transform ${
                        attribution ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Keeps promoter <code className="font-mono text-[11px]">?ref=</code> credit under{' '}
                  <code className="font-mono text-[11px]">{REFERRAL_STORAGE_KEY}</code> for 30 days.
                </p>
              </div>

              <div className="rounded-2xl border border-black/10 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] p-3">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="consent-ads-switch"
                    className="text-xs font-bold text-ink cursor-pointer"
                  >
                    Advertising Partners
                  </label>
                  <button
                    id="consent-ads-switch"
                    type="button"
                    role="switch"
                    aria-checked={advertising}
                    aria-label="Toggle advertising partner scripts"
                    onClick={() => setAdvertising((v) => !v)}
                    className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full border transition-colors ${
                      advertising
                        ? 'border-brand bg-brand'
                        : 'border-black/15 dark:border-white/20 bg-black/10 dark:bg-white/10'
                    }`}
                  >
                    <span
                      className={`inline-block h-4 w-4 rounded-full bg-surface shadow transition-transform ${
                        advertising ? 'translate-x-6' : 'translate-x-1'
                      }`}
                    />
                  </button>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                  Allows Adsterra sponsored slots that help keep PinFlow 100% free forever.
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-3 text-xs text-ink-muted">
                <button
                  type="button"
                  onClick={() => navigateToLegalPage('cookies')}
                  className="underline underline-offset-2 hover:text-ink"
                >
                  Cookie Policy
                </button>
                <button
                  type="button"
                  onClick={() => navigateToLegalPage('privacy')}
                  className="underline underline-offset-2 hover:text-ink"
                >
                  Privacy Policy
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={acceptEssentialOnly}
                  className="glass-pill-btn px-4 text-xs font-semibold text-ink"
                >
                  {t.cookie.essentialOnly}
                </button>
                <button
                  type="button"
                  onClick={() => savePreferences({ attribution, advertising })}
                  className="btn-pin-primary min-h-[44px] px-5 text-xs"
                >
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  <span>{t.cookie.savePrefs}</span>
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-3.5 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-soft">
                <Cookie className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-xs leading-relaxed text-ink-muted">
                <p className="font-semibold text-ink">{t.cookie.title}</p>
                <p className="mt-0.5">
                  {t.cookie.desc}{' '}
                  <button
                    type="button"
                    onClick={() => navigateToLegalPage('cookies')}
                    className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
                  >
                    Cookie Policy
                  </button>
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={openPreferences}
                className="glass-pill-btn px-3.5 text-xs font-semibold text-ink"
              >
                {t.cookie.managePrefs}
              </button>
              <button
                type="button"
                onClick={acceptEssentialOnly}
                className="glass-pill-btn px-3.5 text-xs font-semibold text-ink"
              >
                {t.cookie.essentialOnly}
              </button>
              <button
                type="button"
                onClick={acceptAll}
                className="btn-pin-primary min-h-[44px] px-5 text-xs"
              >
                {t.cookie.acceptAll}
              </button>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
}
