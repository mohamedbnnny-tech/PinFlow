import { useEffect, useState } from 'react';
import { CheckCircle2, Download, MoreVertical, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { OPEN_INSTALL_GUIDE_EVENT, usePwaInstall } from '@/hooks/usePwaInstall';
import { useI18n } from '@/hooks/useI18n';

export function HeaderInstallButton() {
  const { showInstallButton, triggerInstall } = usePwaInstall();
  const { t } = useI18n();

  if (!showInstallButton) return null;

  return (
    <button
      type="button"
      onClick={() => void triggerInstall()}
      aria-label={t.nav.installApp}
      className="glass-pill-btn border-brand/35 dark:border-brand-soft/35 bg-brand/10 dark:bg-brand/20 px-3 sm:px-3.5 text-[11px] sm:text-xs font-bold text-brand dark:text-brand-soft whitespace-nowrap shrink-0"
    >
      <Download className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{t.nav.installApp}</span>
    </button>
  );
}

export function InstallAppBanner() {
  const { showInstallBanner, canNativeInstall, triggerInstall, dismissBanner } = usePwaInstall();

  if (!showInstallBanner) return null;

  return (
    <section
      aria-label="Install PinFlow app"
      className="mx-auto mt-5 max-w-3xl px-4 sm:px-6"
    >
      <div className="liquid-glass liquid-specular flex flex-col gap-3 rounded-3xl px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3 min-w-0">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand dark:bg-brand/20 dark:text-brand-soft">
            <Smartphone className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="min-w-0">
            <p className="text-sm font-bold text-ink leading-snug">
              Install PinFlow App
            </p>
            <p className="text-xs text-ink-muted leading-snug">
              {canNativeInstall
                ? 'Save PinFlow to your device for instant 1-tap Pinterest downloads.'
                : 'Add PinFlow to your Home Screen or Dock for fast app-like access.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0 self-end sm:self-center">
          <button
            type="button"
            onClick={() => void triggerInstall()}
            className="btn-pin-primary min-h-[44px] px-5 text-xs sm:text-sm whitespace-nowrap"
          >
            <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Install</span>
          </button>
          <button
            type="button"
            onClick={dismissBanner}
            aria-label="Dismiss install banner"
            className="glass-pill-btn h-11 w-11 shrink-0 text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

export function InstallGuideDialog() {
  const { isIOSSafari } = usePwaInstall();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener(OPEN_INSTALL_GUIDE_EVENT, onOpen);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener(OPEN_INSTALL_GUIDE_EVENT, onOpen);
      window.removeEventListener('keydown', onKey);
    };
  }, []);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pwa-install-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-4"
    >
      <div
        aria-hidden="true"
        onClick={() => setOpen(false)}
        className="fixed inset-0 bg-black/55 backdrop-blur-sm"
      />
      <div className="liquid-glass liquid-specular relative z-10 w-full max-w-sm rounded-t-4xl sm:rounded-4xl px-5 pt-4 pb-safe sm:p-6">
        <div className="mx-auto mb-3 h-1.5 w-11 rounded-full bg-zinc-400/50 dark:bg-white/25 sm:hidden" />

        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 id="pwa-install-title" className="text-base font-bold text-ink">
              {isIOSSafari ? 'Install PinFlow on iPhone' : 'Install PinFlow App'}
            </h3>
            <p className="mt-0.5 text-xs text-ink-muted">
              Add PinFlow to your device in 3 quick steps
            </p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close install instructions"
            className="glass-pill-btn h-11 w-11 shrink-0 text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {isIOSSafari ? (
          <ol className="mt-4 space-y-3 text-sm text-ink">
            <li className="flex items-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand dark:bg-brand/20 dark:text-brand-soft">
                <Share className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                1. Tap the <strong>Share</strong> button in Safari.
              </span>
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand dark:bg-brand/20 dark:text-brand-soft">
                <PlusSquare className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                2. Choose <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
              </span>
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-2.5">
              <span className="status-success-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                3. Tap <strong>Add</strong> in the top-right corner.
              </span>
            </li>
          </ol>
        ) : (
          <ol className="mt-4 space-y-3 text-sm text-ink">
            <li className="flex items-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand dark:bg-brand/20 dark:text-brand-soft">
                <MoreVertical className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                1. Open your browser’s <strong>Address Bar</strong> or <strong>Menu</strong>.
              </span>
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-brand/12 text-brand dark:bg-brand/20 dark:text-brand-soft">
                <Download className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                2. Select <strong>&ldquo;Install PinFlow&rdquo;</strong> or <strong>&ldquo;Add to Home Screen&rdquo;</strong>.
              </span>
            </li>
            <li className="flex items-center gap-3 rounded-2xl border border-black/5 dark:border-white/10 bg-black/[0.02] dark:bg-white/[0.04] px-3.5 py-2.5">
              <span className="status-success-badge flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
              </span>
              <span>
                3. Tap <strong>Install</strong> to launch like a native app.
              </span>
            </li>
          </ol>
        )}

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="btn-pin-primary mt-5 w-full px-5 text-sm"
        >
          Got it
        </button>
      </div>
    </div>
  );
}
