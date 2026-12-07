import { useEffect, useState } from 'react';
import { PinFlowBrushWord, PinFlowIcon } from '@/components/PinFlowLogo';

const SESSION_KEY = 'pinflow-intro-seen';

/**
 * Short (~1.8s) foggy intro revealing the large PinFlow brush wordmark ("TO SAVE ALL") & tilted raspberry pin.
 * Plays once per session, skippable, never loops, never blocks input after fade.
 */
export default function CinematicIntro() {
  const [phase, setPhase] = useState<'active' | 'fading' | 'done'>(() => {
    try {
      if (sessionStorage.getItem(SESSION_KEY) === '1') return 'done';
      if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return 'done';
      }
      return 'active';
    } catch {
      return 'done';
    }
  });

  const dismiss = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {
      // ignore
    }
    setPhase((prev) => (prev === 'done' ? 'done' : 'fading'));
  };

  useEffect(() => {
    if (phase !== 'active') return;
    const fadeTimer = window.setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {
        // ignore
      }
      setPhase('fading');
    }, 1550);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismiss();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(fadeTimer);
      window.removeEventListener('keydown', onKey);
    };
  }, [phase]);

  useEffect(() => {
    if (phase !== 'fading') return;
    const doneTimer = window.setTimeout(() => setPhase('done'), 450);
    return () => window.clearTimeout(doneTimer);
  }, [phase]);

  if (phase === 'done') return null;

  return (
    <div
      role="presentation"
      onClick={dismiss}
      className={`fixed inset-0 z-[80] flex flex-col items-center justify-center bg-canvas/95 backdrop-blur-2xl transition-opacity duration-500 ${
        phase === 'fading' ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Foggy raspberry ambient glow behind glass */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute h-80 w-80 rounded-full blur-[95px] opacity-65"
        style={{
          background:
            'radial-gradient(circle, rgba(var(--color-brand-primary-rgb), 0.52) 0%, rgba(var(--color-brand-deep-rgb), 0.22) 52%, transparent 74%)',
        }}
      />

      {/* Subtle floating depth pushpin silhouettes */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-25">
        <PinFlowIcon className="absolute top-1/4 left-[18%] h-10 w-10 -rotate-12 blur-[1px]" />
        <PinFlowIcon className="absolute bottom-1/4 right-[18%] h-12 w-12 rotate-12 blur-[1.5px]" />
      </div>

      <div className="intro-logo-emerge relative flex flex-col items-center gap-4 px-6">
        <div className="liquid-glass liquid-specular flex flex-col items-center gap-3 rounded-4xl px-10 py-8 sm:px-14 sm:py-10">
          <PinFlowIcon className="h-24 w-24 sm:h-28 sm:w-28 drop-shadow-[0_12px_28px_rgba(var(--color-brand-primary-rgb),0.36)]" />
          <PinFlowBrushWord size="lg" className="items-center" />
          <p className="mt-1 text-[11px] font-semibold tracking-[0.28em] text-brand dark:text-brand-soft uppercase">
            TO SAVE ALL
          </p>
        </div>
        <p className="text-xs font-semibold tracking-widest text-ink-muted uppercase">
          Pinterest Video Downloader
        </p>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          dismiss();
        }}
        className="glass-pill-btn mt-7 min-h-[44px] px-5 py-2 text-xs font-semibold text-ink-muted hover:text-ink"
      >
        Skip
      </button>
    </div>
  );
}
