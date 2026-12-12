import { useEffect, useMemo, useRef } from 'react';
import { ArrowUpRight, Crown, Sparkles } from 'lucide-react';
import { useSpecularPointer } from '@/hooks/useSpecularPointer';
import { buildCpaLockerUrl, monetizationConfig } from '@/lib/monetization';
import { useConsent } from '@/hooks/useConsent';
import { useI18n } from '@/hooks/useI18n';

const LEADERBOARD_WIDTH = 728;
const LEADERBOARD_HEIGHT = 90;
const MREC_WIDTH = 300;
const MREC_HEIGHT = 250;

function buildHighPerfSrcDoc(key: string, width: number, height: number): string {
  const safeKey = key.replace(/[^a-zA-Z0-9_-]/g, '');
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>html,body{margin:0;padding:0;width:${width}px;height:${height}px;overflow:hidden;background:transparent;}</style>
  </head>
  <body>
    <script type="text/javascript">
      atOptions = {
        'key': '${safeKey}',
        'format': 'iframe',
        'height': ${height},
        'width': ${width},
        'params': {}
      };
    </script>
    <script type="text/javascript" src="https://www.highperformanceformat.com/${safeKey}/invoke.js"></script>
  </body>
</html>`;
}

/**
 * Slot 1 & Slot 5: Responsive 728x90 Adsterra Leaderboard.
 * Always requests 728x90 inside an isolated iframe, wrapped in a fixed-height
 * responsive scaling container with zero horizontal scroll on mobile.
 */
export function AdsterraLeaderboardSlot({
  slotId,
  className = '',
}: {
  slotId: 'hero-top' | 'bottom';
  className?: string;
}) {
  const { consent, openPreferences } = useConsent();
  const { t } = useI18n();
  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLElement>();
  const containerRef = useRef<HTMLDivElement>(null);

  const bannerKey = monetizationConfig.ADSTERRA_BANNER_KEY.trim();
  const canLoadAds = consent.advertising && Boolean(bannerKey);

  const bannerSrcDoc = useMemo(
    () => (canLoadAds ? buildHighPerfSrcDoc(bannerKey, LEADERBOARD_WIDTH, LEADERBOARD_HEIGHT) : ''),
    [bannerKey, canLoadAds]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    // Clear previous DOM nodes inside useEffect for React StrictMode safety
    container.innerHTML = '';
    if (!canLoadAds) return;

    const iframe = document.createElement('iframe');
    iframe.title = `Sponsored 728x90 Banner (${slotId})`;
    iframe.width = String(LEADERBOARD_WIDTH);
    iframe.height = String(LEADERBOARD_HEIGHT);
    iframe.scrolling = 'no';
    iframe.setAttribute(
      'sandbox',
      'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation'
    );
    iframe.className = 'block h-[90px] w-[728px] border-0';
    iframe.srcdoc = bannerSrcDoc;

    container.appendChild(iframe);

    return () => {
      container.innerHTML = '';
    };
  }, [bannerSrcDoc, canLoadAds, slotId]);

  return (
    <aside
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-label="Sponsored display banner"
      data-ad-slot={slotId}
      className={`my-4 mx-auto w-full max-w-[784px] text-center ${className}`}
    >
      <div className="liquid-glass liquid-specular rounded-3xl px-2 py-2.5 sm:px-5 sm:py-3">
        <span className="mb-1.5 block text-[10px] font-bold tracking-[0.22em] text-ink-muted uppercase">
          {t.monetization.sponsored}
        </span>

        <div className="w-full overflow-hidden flex justify-center items-center h-[46px] sm:h-[70px] md:h-[96px]">
          <div className="scale-[0.44] sm:scale-[0.75] md:scale-100 origin-center shrink-0">
            {canLoadAds ? (
              <div
                ref={containerRef}
                className="w-[728px] h-[90px] overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03]"
              />
            ) : (
              <div className="flex h-[90px] w-[728px] items-center justify-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] px-4 text-sm font-medium text-ink-muted">
                <span>{t.monetization.bannerPaused}</span>
                <button
                  type="button"
                  onClick={openPreferences}
                  className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
                >
                  {t.monetization.managePrefs}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  );
}

/**
 * Slot 2: Gold VIP 4K · Original Quality Unlock CTA wired to CPA_LOCKER_BASE_URL,
 * forwarding any ?ref= query parameter or stored saveall_ref_code as &aff_sub4=.
 */
export function GoldVipUnlockButton({ className = '' }: { className?: string }) {
  const { consent } = useConsent();
  const { t } = useI18n();
  const lockerUrl = useMemo(
    () => buildCpaLockerUrl(monetizationConfig.CPA_LOCKER_BASE_URL, consent.attribution),
    [consent.attribution]
  );

  const content = (
    <>
      <Crown className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{t.downloader.vipButton}</span>
    </>
  );

  if (!lockerUrl) {
    return (
      <button
        type="button"
        disabled
        aria-label={t.downloader.vipButton}
        className={`btn-vip-gold px-5 text-xs sm:text-sm opacity-90 cursor-not-allowed ${className}`}
      >
        {content}
      </button>
    );
  }

  return (
    <a
      href={lockerUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-vip-gold px-5 text-xs sm:text-sm ${className}`}
    >
      {content}
    </a>
  );
}

/**
 * Slot 3: Result Card Medium Rectangle (300x250).
 * Centered immediately below the Gold VIP button inside the download result card.
 */
export function AdsterraMediumRectangle() {
  const { consent, openPreferences } = useConsent();
  const { t } = useI18n();
  const containerRef = useRef<HTMLDivElement>(null);

  const bannerKey = monetizationConfig.ADSTERRA_BANNER_KEY.trim();
  const canLoadAds = consent.advertising && Boolean(bannerKey);

  const rectSrcDoc = useMemo(
    () => (canLoadAds ? buildHighPerfSrcDoc(bannerKey, MREC_WIDTH, MREC_HEIGHT) : ''),
    [bannerKey, canLoadAds]
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.innerHTML = '';
    if (!canLoadAds) return;

    const iframe = document.createElement('iframe');
    iframe.title = 'Sponsored 300x250 Banner';
    iframe.width = String(MREC_WIDTH);
    iframe.height = String(MREC_HEIGHT);
    iframe.scrolling = 'no';
    iframe.setAttribute(
      'sandbox',
      'allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation'
    );
    iframe.className = 'block h-[250px] w-[300px] border-0';
    iframe.srcdoc = rectSrcDoc;

    container.appendChild(iframe);

    return () => {
      container.innerHTML = '';
    };
  }, [rectSrcDoc, canLoadAds]);

  return (
    <div
      data-ad-slot="result-mrec"
      aria-label="Sponsored recommendation"
      className="w-[300px] min-h-[250px] mx-auto mt-4 flex flex-col items-center justify-center rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03] overflow-hidden text-center"
    >
      {canLoadAds ? (
        <div ref={containerRef} className="w-[300px] h-[250px]" />
      ) : (
        <div className="flex h-[250px] w-[300px] flex-col items-center justify-center gap-2 px-4 text-xs text-ink-muted">
          <span className="text-[10px] font-bold tracking-[0.22em] uppercase">
            {t.monetization.sponsored}
          </span>
          <p>{t.monetization.nativePaused}</p>
          <button
            type="button"
            onClick={openPreferences}
            className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
          >
            {t.monetization.managePrefs}
          </button>
        </div>
      )}
    </div>
  );
}

/**
 * Slot 4: Mid-Page Adsterra Native Banner container (#container-${ADSTERRA_NATIVE_KEY})
 * placed directly between the main download tool and the Features / How to Use / FAQ sections.
 */
export function AdsterraNativeBanner() {
  const { consent, openPreferences } = useConsent();
  const { t } = useI18n();
  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLDivElement>();
  const hostRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const nativeKey = monetizationConfig.ADSTERRA_NATIVE_KEY.trim();
  const canLoadAds = consent.advertising && Boolean(nativeKey);
  const containerId = nativeKey ? `container-${nativeKey}` : 'container-adsterra-native';

  useEffect(() => {
    const host = hostRef.current;
    const containerEl = containerRef.current;
    if (!host || !containerEl) return;

    // StrictMode-safe cleanup of previous hydrated ad nodes before injecting script
    containerEl.innerHTML = '';
    if (!canLoadAds) return;

    const existingScripts = host.querySelectorAll<HTMLScriptElement>(
      `script[data-pinflow-native="${nativeKey}"]`
    );
    existingScripts.forEach((s) => s.remove());

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-pinflow-native', nativeKey);
    script.src = `https://www.profitabledisplaynetwork.com/${encodeURIComponent(nativeKey)}/invoke.js`;

    host.appendChild(script);

    return () => {
      script.remove();
      containerEl.innerHTML = '';
    };
  }, [nativeKey, canLoadAds]);

  return (
    <aside
      aria-label="Sponsored recommendations"
      data-ad-slot="mid-native"
      className="mx-auto my-6 max-w-6xl px-4 sm:px-6"
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="liquid-glass liquid-specular rounded-3xl p-4 sm:p-5"
      >
        <span className="mb-2 block text-center text-[10px] font-bold tracking-[0.22em] text-ink-muted uppercase">
          {t.monetization.sponsored}
        </span>
        <div ref={hostRef} className="min-h-[90px] w-full flex flex-col justify-center">
          <div ref={containerRef} id={containerId} className="w-full" />
          {!canLoadAds && (
            <p className="py-4 text-center text-xs text-ink-muted">
              {t.monetization.nativePaused}{' '}
              <button
                type="button"
                onClick={openPreferences}
                className="font-semibold text-brand dark:text-brand-soft underline underline-offset-2"
              >
                {t.monetization.cookiePrefs}
              </button>
            </p>
          )}
        </div>
      </div>
    </aside>
  );
}

/**
 * Slot 5 Partner Card: Compact single-row Systeme.io card linked to SYSTEME_REFERRAL_URL.
 */
export function SystemeAffiliateCard() {
  const { t } = useI18n();
  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLDivElement>();
  const referralUrl = monetizationConfig.SYSTEME_REFERRAL_URL.trim();

  return (
    <section
      aria-label="Creator automation toolkit"
      data-ad-slot="systeme-partner"
      className="mx-auto mt-4 max-w-6xl px-4 sm:px-6"
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="liquid-glass liquid-specular liquid-glass-refract glass-hover-lift rounded-3xl px-5 py-4 sm:px-6"
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1 min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full border border-brand/25 dark:border-brand-soft/30 bg-brand/10 dark:bg-brand/20 px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-brand dark:text-brand-soft uppercase">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {t.monetization.partnerBadge}
              </span>
              <h2 className="text-sm sm:text-base font-extrabold tracking-tight text-ink">
                {t.monetization.systemeTitle}
              </h2>
            </div>
            <p className="text-xs text-ink-muted truncate sm:whitespace-normal">
              {t.monetization.systemeDesc}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={referralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pin-primary min-h-[42px] w-full px-5 text-xs sm:text-sm whitespace-nowrap sm:w-auto"
            >
              <span>{t.monetization.systemeCta}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
