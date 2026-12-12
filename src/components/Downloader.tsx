import { useEffect, useMemo, useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Download,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import { useSpecularPointer } from '@/hooks/useSpecularPointer';
import { useI18n } from '@/hooks/useI18n';
import SegmentedControl, { type SegmentOption } from '@/components/SegmentedControl';
import ResultSheet from '@/components/ResultSheet';
import { AdsterraMediumRectangle, GoldVipUnlockButton } from '@/components/MonetizationSlots';
import { sanitizeAndValidatePinUrl } from '@/lib/urlUtils';

type Status = 'idle' | 'loading' | 'success' | 'error';
type PinMode = 'video' | 'idea' | 'short';
type ErrorKind = 'none' | 'invalid' | 'other-platform' | 'failed';

const PLACEHOLDERS: Record<PinMode, string> = {
  video: 'https://pinterest.com/pin/...',
  idea: 'https://pinterest.com/pin/... (Idea Pin video)',
  short: 'https://pin.it/...',
};

const SMARTLINK_URL = 'https://jackal.jackalwep2.workers.dev';
const MAX_RETRIES = 2;
const REQUEST_TIMEOUT_MS = 8000;

export default function Downloader() {
  const { t } = useI18n();
  const [mode, setMode] = useState<PinMode>('video');
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [errorKind, setErrorKind] = useState<ErrorKind>('none');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'image'>('video');
  const [sheetOpen, setSheetOpen] = useState(false);

  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLFormElement>();
  const unmountAbortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    unmountAbortRef.current = controller;
    return () => {
      controller.abort();
    };
  }, []);

  const modeOptions: SegmentOption<PinMode>[] = useMemo(
    () => [
      { value: 'video', label: t.downloader.modeVideo },
      { value: 'idea', label: t.downloader.modeIdea },
      { value: 'short', label: t.downloader.modeShort },
    ],
    [t.downloader.modeIdea, t.downloader.modeShort, t.downloader.modeVideo]
  );

  const errorMessage = useMemo(() => {
    if (errorKind === 'other-platform') return t.downloader.errorOtherPlatform;
    if (errorKind === 'invalid') return t.downloader.errorInvalid;
    return t.downloader.errorFailed;
  }, [errorKind, t.downloader.errorFailed, t.downloader.errorInvalid, t.downloader.errorOtherPlatform]);

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        if (status === 'error') {
          setStatus('idle');
          setErrorKind('none');
        }
      }
    } catch {
      // clipboard permission denied; user can paste manually
    }
  };

  // Preserved extraction endpoint (https://cobalt.tools) with URL sanitization, 8s hard timeout & maxRetries = 2
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const sanitized = sanitizeAndValidatePinUrl(url);
    if (!sanitized.valid) {
      setStatus('error');
      setErrorKind(sanitized.isOtherSocialHost ? 'other-platform' : 'invalid');
      return;
    }

    setStatus('loading');
    setErrorKind('none');

    for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
      if (unmountAbortRef.current?.signal.aborted) return;

      const attemptController = new AbortController();
      const onUnmountAbort = () => attemptController.abort();
      unmountAbortRef.current?.signal.addEventListener('abort', onUnmountAbort, { once: true });
      const timeoutId = window.setTimeout(() => attemptController.abort(), REQUEST_TIMEOUT_MS);

      try {
        const res = await fetch('https://cobalt.tools', {
          method: 'POST',
          headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
          body: JSON.stringify({ url: sanitized.normalizedUrl }),
          signal: attemptController.signal,
        });

        window.clearTimeout(timeoutId);
        unmountAbortRef.current?.signal.removeEventListener('abort', onUnmountAbort);

        if (!res.ok && res.status >= 500 && attempt < MAX_RETRIES) {
          continue;
        }

        const data = (await res.json()) as { url?: string; filename?: string };
        if (data && data.url) {
          setMediaUrl(data.url);
          setMediaType(data.filename?.endsWith('.mp3') ? 'image' : 'video');
          setStatus('success');
          setErrorKind('none');
          setSheetOpen(true);
          return;
        }

        setStatus('error');
        setErrorKind('failed');
        return;
      } catch {
        window.clearTimeout(timeoutId);
        unmountAbortRef.current?.signal.removeEventListener('abort', onUnmountAbort);
        if (unmountAbortRef.current?.signal.aborted) return;

        if (attempt === MAX_RETRIES) {
          setStatus('error');
          setErrorKind('failed');
          return;
        }
      }
    }
  };

  // Preserved download + Smartlink trigger strictly on final Download click
  const handleDownload = () => {
    const a = document.createElement('a');
    a.href = mediaUrl;
    a.download = '';
    a.rel = 'noopener';
    document.body.appendChild(a);
    a.click();
    a.remove();

    window.open(SMARTLINK_URL, '_blank');
  };

  return (
    <div id="downloader" className="w-full">
      <div className="mb-4 flex justify-center">
        <SegmentedControl
          ariaLabel="Pinterest pin link type"
          options={modeOptions}
          value={mode}
          onChange={setMode}
        />
      </div>

      <form
        ref={cardRef}
        onSubmit={handleSubmit}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        noValidate
        className="liquid-glass liquid-specular liquid-glass-refract glass-hover-lift rounded-4xl p-5 sm:p-8"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="pin-url"
            className="text-xs font-semibold tracking-wide text-ink-muted"
          >
            {t.downloader.pasteLabel}
          </label>
          <span className="status-success-badge rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            {t.downloader.freeBadge}
          </span>
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1 min-w-0">
            <input
              id="pin-url"
              type="url"
              value={url}
              onChange={(e) => {
                setUrl(e.target.value);
                if (status === 'error') {
                  setStatus('idle');
                  setErrorKind('none');
                }
              }}
              placeholder={PLACEHOLDERS[mode]}
              aria-label={t.downloader.pasteLabel}
              className="w-full min-h-[48px] rounded-full border border-black/10 dark:border-white/15 bg-surface/85 dark:bg-surface-elevated/80 ps-5 pe-24 py-3 text-sm sm:text-base text-ink placeholder:text-ink-muted outline-none backdrop-blur-md transition-all duration-200 focus:border-brand focus:ring-4 focus:ring-brand-soft/30"
            />
            <button
              type="button"
              onClick={handlePaste}
              aria-label={t.downloader.pasteBtn}
              className="glass-pill-btn absolute end-1 top-1/2 -translate-y-1/2 min-h-[40px] px-3 text-xs font-semibold text-ink"
            >
              <ClipboardPaste className="h-3.5 w-3.5 text-brand dark:text-brand-soft" />
              <span>{t.downloader.pasteBtn}</span>
            </button>
          </div>

          <button
            type="submit"
            disabled={status === 'loading'}
            className="btn-pin-primary px-7 text-sm sm:text-base whitespace-nowrap shrink-0 disabled:opacity-60 disabled:pointer-events-none"
          >
            {status === 'loading' ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>{t.downloader.fetchingBtn}</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>{t.downloader.downloadBtn}</span>
              </>
            )}
          </button>
        </div>

        {/* Skeleton Loading State */}
        {status === 'loading' && (
          <div
            aria-live="polite"
            className="mt-5 rounded-3xl border border-black/10 dark:border-white/10 bg-black/[0.03] dark:bg-white/[0.04] p-4 sm:p-5"
          >
            <div className="flex items-center gap-3">
              <div className="skeleton-shimmer h-11 w-11 shrink-0 rounded-2xl bg-black/10 dark:bg-white/10" />
              <div className="flex-1 space-y-2">
                <div className="skeleton-shimmer h-3.5 w-36 rounded-full bg-black/10 dark:bg-white/10" />
                <div className="skeleton-shimmer h-2.5 w-52 max-w-full rounded-full bg-black/10 dark:bg-white/10" />
              </div>
            </div>
          </div>
        )}

        {/* Clear Error State (distinct semantic color + explicit AlertCircle icon + text) */}
        {status === 'error' && (
          <p
            role="alert"
            className="status-error-box mt-4 flex items-center gap-2.5 rounded-2xl px-4 py-3 text-sm font-medium"
          >
            <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>{errorMessage}</span>
          </p>
        )}

        {/* Clear Inline Result Card (standard MP4/HD buttons + Slot 2 Gold VIP + Slot 3 300x250) */}
        {status === 'success' && (
          <div
            data-testid="download-result-card"
            className="mt-5 flex flex-col gap-4 rounded-3xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] p-4 sm:p-5"
          >
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-3 min-w-0">
                <span className="status-success-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
                  <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-ink">{t.downloader.readyTitle}</p>
                  <p className="truncate text-xs text-ink-muted">{t.downloader.readySubtitle}</p>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="btn-pin-primary px-5 text-xs sm:text-sm whitespace-nowrap"
                >
                  <Download className="h-4 w-4" />
                  {t.downloader.saveVideo}
                </button>
                <button
                  type="button"
                  onClick={() => setSheetOpen(true)}
                  aria-label={t.downloader.options}
                  className="glass-pill-btn px-3.5 text-xs font-semibold text-ink"
                >
                  <SlidersHorizontal className="h-4 w-4" />
                  <span className="hidden sm:inline">{t.downloader.options}</span>
                </button>
              </div>
            </div>

            {/* Slot 2: Gold VIP 4K Unlock directly beneath standard download buttons */}
            <div className="border-t border-black/5 dark:border-white/10 pt-3">
              <GoldVipUnlockButton className="w-full" />
              {/* Slot 3: Result Card Medium Rectangle (300x250) centered below Gold VIP */}
              {!sheetOpen && <AdsterraMediumRectangle />}
            </div>
          </div>
        )}
      </form>

      {/* Non-Affiliation & Fair-Use Disclaimer directly below the download box */}
      <p
        data-testid="downloader-disclaimer"
        className="mx-auto mt-3.5 max-w-2xl px-2 text-center text-[11px] leading-relaxed text-ink-muted"
      >
        {t.downloader.disclaimer}
      </p>

      <ResultSheet
        open={sheetOpen}
        mediaUrl={mediaUrl}
        mediaType={mediaType}
        onClose={() => setSheetOpen(false)}
        onDownload={handleDownload}
      />
    </div>
  );
}
