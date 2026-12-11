import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Crown, Sparkles } from 'lucide-react';
import { useSpecularPointer } from '@/hooks/useSpecularPointer';
import { buildCpaLockerUrl, monetizationConfig } from '@/lib/monetization';
import { useConsent } from '@/hooks/useConsent';
import { useI18n } from '@/hooks/useI18n';

const BANNER_WIDTH = 728;
const BANNER_HEIGHT = 90;

/**
 * Dedicated Liquid Glass "SPONSORED" display banner below the downloader box.
 * Always requests 728x90 in atOptions (never 320x50), scales proportionally
 * inside an overflow-hidden wrapper for edge-to-edge mobile rendering, and
 * loads third-party ad scripts only when advertising consent is granted.
 */
export function AdsterraDisplayBanner() {
  const { consent, openPreferences } = useConsent();
  const { t } = useI18n();
  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLElement>();
  const measureRef = useRef<HTMLDivElement>(null);
  const [containerWidth, setContainerWidth] = useState<number>(BANNER_WIDTH);

  const bannerKey = monetizationConfig.ADSTERRA_BANNER_KEY.trim();
  const canLoadAds = consent.advertising && Boolean(bannerKey);

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const updateWidth = () => {
      const nextWidth = el.clientWidth;
      if (nextWidth > 0) setContainerWidth(nextWidth);
    };

    updateWidth();

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(updateWidth);
      ro.observe(el);
      return () => ro.disconnect();
    }

    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  const scale = useMemo(() => {
    if (containerWidth <= 0) return 1;
    return Math.min(1, containerWidth / BANNER_WIDTH);
  }, [containerWidth]);

  const scaledHeight = Math.max(1, Math.round(BANNER_HEIGHT * scale));
  const scaledWidth = Math.min(BANNER_WIDTH, Math.max(1, Math.round(BANNER_WIDTH * scale)));

  const bannerSrcDoc = useMemo(() => {
    if (!canLoadAds) return '';
    const safeKey = bannerKey.replace(/[^a-zA-Z0-9_-]/g, '');
    return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <style>html,body{margin:0;padding:0;width:728px;height:90px;overflow:hidden;background:transparent;}</style>
  </head>
  <body>
    <script type="text/javascript">
      atOptions = {
        'key': '${safeKey}',
        'format': 'iframe',
        'height': 90,
        'width': 728,
        'params': {}
      };
    </script>
    <script type="text/javascript" src="https://www.highperformanceformat.com/${safeKey}/invoke.js"></script>
  </body>
</html>`;
  }, [bannerKey, canLoadAds]);

  return (
    <aside
      ref={cardRef}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      aria-label="Sponsored display banner"
      className="liquid-glass liquid-specular mx-auto mt-6 w-full max-w-[784px] rounded-3xl px-3 py-3 sm:px-6 sm:py-3.5 text-center"
    >
      <span className="mb-2 block text-[10px] font-bold tracking-[0.22em] text-ink-muted uppercase">
        {t.monetization.sponsored}
      </span>

      <div ref={measureRef} className="mx-auto w-full max-w-[728px]">
        <div
          className="relative mx-auto overflow-hidden rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.03]"
          style={{
            width: `${scaledWidth}px`,
            height: `${scaledHeight}px`,
          }}
        >
          <div
            style={{
              width: `${BANNER_WIDTH}px`,
              height: `${BANNER_HEIGHT}px`,
              transform: `scale(${scale})`,
              transformOrigin: 'top left',
            }}
          >
            {canLoadAds ? (
              <iframe
                title="Sponsored Banner"
                srcDoc={bannerSrcDoc}
                width={BANNER_WIDTH}
                height={BANNER_HEIGHT}
                scrolling="no"
                sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
                className="block h-[90px] w-[728px] border-0"
              />
            ) : (
              <div className="flex h-[90px] w-[728px] items-center justify-center gap-3 px-4 text-xs font-medium text-ink-muted">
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
 * Gold VIP 4K · Original Quality Unlock CTA wired to CPA_LOCKER_BASE_URL,
 * forwarding any ?ref= query parameter (or consented attribution) as &aff_sub4=.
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
 * Adsterra Native Banner container (#container-${ADSTERRA_NATIVE_KEY})
 * rendered cleanly below the instructions section and gated by advertising consent.
 * Clears previous DOM nodes on unmount/re-mount for React StrictMode safety.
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
    containerEl.replaceChildren();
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
      containerEl.replaceChildren();
    };
  }, [nativeKey, canLoadAds]);

  return (
    <aside
      aria-label="Sponsored recommendations"
      className="mx-auto mt-10 max-w-6xl px-4 sm:px-6"
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="liquid-glass liquid-specular rounded-3xl p-4 sm:p-6"
      >
        <span className="mb-3 block text-center text-[10px] font-bold tracking-[0.22em] text-ink-muted uppercase">
          {t.monetization.sponsored}
        </span>
        <div ref={hostRef} className="min-h-[68px] w-full">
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
 * Sleek bottom affiliate card linked to SYSTEME_REFERRAL_URL.
 */
export function SystemeAffiliateCard() {
  const { t } = useI18n();
  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLDivElement>();
  const referralUrl = monetizationConfig.SYSTEME_REFERRAL_URL.trim();

  return (
    <section
      aria-label="Creator automation toolkit"
      className="mx-auto mt-20 max-w-6xl px-4 sm:px-6"
    >
      <div
        ref={cardRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="liquid-glass liquid-specular liquid-glass-refract glass-hover-lift rounded-4xl p-6 sm:p-8"
      >
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand/25 dark:border-brand-soft/30 bg-brand/10 dark:bg-brand/20 px-3 py-1 text-[11px] font-bold tracking-wide text-brand dark:text-brand-soft uppercase">
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              {t.monetization.partnerBadge}
            </span>
            <h2 className="mt-3 text-xl font-extrabold tracking-tighter text-ink sm:text-2xl">
              {t.monetization.systemeTitle}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {t.monetization.systemeDesc}
            </p>
          </div>

          <div className="shrink-0">
            <a
              href={referralUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pin-primary w-full px-6 text-sm whitespace-nowrap md:w-auto"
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
