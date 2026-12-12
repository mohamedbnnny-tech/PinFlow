import { useEffect, useRef, useState, type TouchEvent, type PointerEvent } from 'react';
import { Check, CheckCircle2, Copy, Download, ExternalLink, X } from 'lucide-react';
import { useSpecularPointer } from '@/hooks/useSpecularPointer';
import { useI18n } from '@/hooks/useI18n';
import { AdsterraMediumRectangle, GoldVipUnlockButton } from '@/components/MonetizationSlots';

interface ResultSheetProps {
  open: boolean;
  mediaUrl: string;
  mediaType: 'video' | 'image';
  onClose: () => void;
  onDownload: () => void;
}

/**
 * Draggable iOS Liquid Glass download result card for PinFlow:
 * Standard MP4/HD buttons -> Slot 2 (Gold VIP 4K) -> Slot 3 (300x250 Medium Rectangle).
 */
export default function ResultSheet({
  open,
  mediaUrl,
  mediaType,
  onClose,
  onDownload,
}: ResultSheetProps) {
  const { t } = useI18n();
  const { ref: glassRef, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLDivElement>();
  const [dragY, setDragY] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [copied, setCopied] = useState(false);
  const startYRef = useRef<number | null>(null);

  useEffect(() => {
    if (!open) {
      setDragY(0);
      setDragging(false);
      setCopied(false);
      return;
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const beginDrag = (clientY: number) => {
    startYRef.current = clientY;
    setDragging(true);
  };

  const moveDrag = (clientY: number) => {
    if (startYRef.current === null) return;
    const delta = Math.max(0, clientY - startYRef.current);
    setDragY(delta);
  };

  const endDrag = () => {
    if (dragY > 90) {
      onClose();
    } else {
      setDragY(0);
    }
    startYRef.current = null;
    setDragging(false);
  };

  const handleTouchStart = (e: TouchEvent) => beginDrag(e.touches[0].clientY);
  const handleTouchMove = (e: TouchEvent) => moveDrag(e.touches[0].clientY);
  const handleHandlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    beginDrag(e.clientY);
  };
  const handleHandlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragging) moveDrag(e.clientY);
  };

  const handleCopyStream = async () => {
    try {
      await navigator.clipboard.writeText(mediaUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // clipboard unavailable
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="pinflow-sheet-title"
      className="fixed inset-0 z-50 flex items-end justify-center sm:items-center sm:p-6"
    >
      {/* Dimmed backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="fixed inset-0 bg-black/55 backdrop-blur-sm transition-opacity"
      />

      <div
        ref={glassRef}
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        style={{
          transform: `translateY(${dragY}px)`,
          transition: dragging ? 'none' : 'transform 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="liquid-glass liquid-specular liquid-glass-refract relative z-10 max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-t-4xl sm:rounded-4xl px-5 pt-3 pb-safe sm:p-7"
      >
        {/* Draggable grab handle */}
        <div
          onTouchStart={handleTouchStart}
          onTouchMove={handleTouchMove}
          onTouchEnd={endDrag}
          onPointerDown={handleHandlePointerDown}
          onPointerMove={handleHandlePointerMove}
          onPointerUp={endDrag}
          className="mx-auto flex h-8 w-24 cursor-grab items-center justify-center touch-none active:cursor-grabbing sm:mb-2"
          aria-label="Drag down to dismiss"
        >
          <span className="h-1.5 w-11 rounded-full bg-zinc-400/50 dark:bg-white/25" />
        </div>

        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <span className="status-success-badge flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
            <div>
              <span className="status-success-badge mb-1 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold">
                <Check className="h-3 w-3" aria-hidden="true" />
                {t.resultSheet.badge}
              </span>
              <h2
                id="pinflow-sheet-title"
                className="text-base font-bold tracking-tight text-ink sm:text-lg"
              >
                {t.resultSheet.title}
              </h2>
              <p className="text-xs text-ink-muted">
                {mediaType === 'video' ? t.resultSheet.subtitleVideo : t.resultSheet.subtitleImage}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close download sheet"
            className="glass-pill-btn h-11 w-11 shrink-0 text-ink-muted hover:text-ink"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-6 flex flex-col gap-3">
          {/* Standard MP4 / HD Download Buttons */}
          <button
            type="button"
            onClick={onDownload}
            className="btn-pin-primary w-full px-6 text-sm sm:text-base"
          >
            <Download className="h-4 w-4" />
            {t.resultSheet.downloadBtn}
          </button>

          <div className="grid grid-cols-2 gap-3">
            <a
              href={mediaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-pill-btn w-full px-4 text-xs sm:text-sm font-semibold text-ink"
            >
              <ExternalLink className="h-4 w-4" />
              {t.resultSheet.openStream}
            </a>

            <button
              type="button"
              onClick={handleCopyStream}
              className="glass-pill-btn w-full px-4 text-xs sm:text-sm font-semibold text-ink"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-status-success" aria-hidden="true" />
                  <span>{t.resultSheet.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" aria-hidden="true" />
                  <span>{t.resultSheet.copyLink}</span>
                </>
              )}
            </button>
          </div>

          {/* Slot 2: Gold VIP 4K Unlock directly beneath standard MP4/HD buttons */}
          <GoldVipUnlockButton className="w-full" />

          {/* Slot 3: Medium Rectangle (300x250) centered immediately below Gold VIP button */}
          <AdsterraMediumRectangle />
        </div>
      </div>
    </div>
  );
}
