import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ClipboardPaste,
  Download,
  Loader2,
  SlidersHorizontal,
} from 'lucide-react';
import { useSpecularPointer } from '@/components/LiquidGlass';
import SegmentedControl, { type SegmentOption } from '@/components/SegmentedControl';
import ResultSheet from '@/components/ResultSheet';
import { GoldVipUnlockButton } from '@/components/MonetizationSlots';

type Status = 'idle' | 'loading' | 'success' | 'error';
type PinMode = 'video' | 'idea' | 'short';

const MODE_OPTIONS: SegmentOption<PinMode>[] = [
  { value: 'video', label: 'Video Pin' },
  { value: 'idea', label: 'Idea Pin' },
  { value: 'short', label: 'pin.it Link' },
];

const PLACEHOLDERS: Record<PinMode, string> = {
  video: 'https://pinterest.com/pin/...',
  idea: 'https://pinterest.com/pin/... (Idea Pin video)',
  short: 'https://pin.it/...',
};

const SMARTLINK_URL = 'https://jackal.jackalwep2.workers.dev';

export default function Downloader() {
  const [mode, setMode] = useState<PinMode>('video');
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'video' | 'image'>('video');
  const [sheetOpen, setSheetOpen] = useState(false);

  const { ref: cardRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLFormElement>();

  // Preserved URL validation logic
  const isValidPinterestUrl = (value: string) => {
    try {
      const u = new URL(value);
      return u.hostname.includes('pinterest.com') || u.hostname.includes('pin.it');
    } catch {
      return false;
    }
  };

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setUrl(text);
        if (status === 'error') setStatus('idle');
      }
    } catch {
      // clipboard permission denied; user can paste manually
    }
  };

  // Preserved API call & download extraction logic
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const trimmed = url.trim();
    if (!trimmed || !isValidPinterestUrl(trimmed)) {
      setStatus('error');
      return;
    }

    setStatus('loading');
    try {
      const res = await fetch('https://cobalt.tools', {
        method: 'POST',
        headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
        body: JSON.stringify({ url: trimmed }),
      });
      const data = await res.json();
      if (data && data.url) {
        setMediaUrl(data.url);
        setMediaType(data.filename?.endsWith('.mp3') ? 'image' : 'video');
        setStatus('success');
        setSheetOpen(true);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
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
          options={MODE_OPTIONS}
          value={mode}
          onChange={setMode}
        />
      </div>

      <form
        ref={cardRef}
        onSubmit={handleSubmit}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="liquid-glass liquid-specular liquid-glass-refract glass-hover-lift rounded-4xl p-5 sm:p-8"
      >
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <label
            htmlFor="pin-url"
            className="text-xs font-semibold tracking-wide text-ink-muted"
          >
            Paste Pinterest video link
          </label>
          <span className="status-success-badge rounded-full px-2.5 py-0.5 text-[11px] font-semibold">
            100% Free Forever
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
                if (status === 'error') setStatus('idle');
              }}
              placeholder={PLACEHOLDERS[mode]}
              aria-label="Pinterest video URL"
              className="w-full min-h-[48px] rounded-full border border-black/10 dark:border-white/15 bg-surface/85 dark:bg-surface-elevated/80 px-5 py-3 pr-24 text-sm sm:text-base text-ink placeholder:text-ink-muted outline-none backdrop-blur-md transition-all duration-200 focus:border-brand focus:ring-4 focus:ring-brand-soft/30"
            />
            <button
              type="button"
              onClick={handlePaste}
              aria-label="Paste Pinterest link"
              className="glass-pill-btn absolute right-1 top-1/2 -translate-y-1/2 min-h-[40px] px-3 text-xs font-semibold text-ink"
            >
              <ClipboardPaste className="h-3.5 w-3.5 text-brand dark:text-brand-soft" />
              <span>Paste</span>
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
                <span>Fetching...</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4" />
                <span>Download</span>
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
            <span>
              Error: Could not fetch that Pinterest video. Verify the link is public and try again.
            </span>
          </p>
        )}

        {/* Clear Inline Success State (green semantic status + icon + text; pairs with ResultSheet) */}
        {status === 'success' && (
          <div className="mt-5 flex flex-col gap-3 rounded-3xl border border-black/10 dark:border-white/15 bg-black/[0.03] dark:bg-white/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3 min-w-0">
              <span className="status-success-badge flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-ink">
                  Ready: Pinterest video extracted
                </p>
                <p className="truncate text-xs text-ink-muted">
                  Original HD / 4K MP4 · Watermark-free
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleDownload}
                className="btn-pin-primary px-5 text-xs sm:text-sm whitespace-nowrap"
              >
                <Download className="h-4 w-4" />
                Save Video
              </button>
              <button
                type="button"
                onClick={() => setSheetOpen(true)}
                aria-label="Open download options sheet"
                className="glass-pill-btn px-3.5 text-xs font-semibold text-ink"
              >
                <SlidersHorizontal className="h-4 w-4" />
                <span className="hidden sm:inline">Options</span>
              </button>
            </div>
          </div>
        )}

        <div className="mt-4 flex flex-col items-center justify-between gap-2.5 border-t border-black/5 dark:border-white/10 pt-4 sm:flex-row">
          <p className="text-xs text-ink-muted">
            Optional partner offer · External 4K unlock link
          </p>
          <GoldVipUnlockButton className="w-full sm:w-auto" />
        </div>
      </form>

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
