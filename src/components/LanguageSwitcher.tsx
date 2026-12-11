import { useEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Globe } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '@/lib/translations';
import { useI18n } from '@/hooks/useI18n';

export default function LanguageSwitcher() {
  const { locale, setLocale, t } = useI18n();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current = LANGUAGE_OPTIONS.find((item) => item.code === locale) ?? LANGUAGE_OPTIONS[0];

  useEffect(() => {
    if (!open) return;

    const onPointerDown = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
      }
    };

    window.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={t.nav.languageLabel}
        className="glass-pill-btn min-w-[44px] px-2.5 sm:px-3 text-xs font-semibold text-ink"
      >
        <Globe className="h-3.5 w-3.5 text-brand dark:text-brand-soft shrink-0" aria-hidden="true" />
        <span>{current.short}</span>
        <ChevronDown
          className={`h-3 w-3 text-ink-muted transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          role="menu"
          aria-label={t.nav.languageLabel}
          className="liquid-glass liquid-specular absolute end-0 top-full z-50 mt-2 w-44 rounded-2xl p-1.5"
        >
          {LANGUAGE_OPTIONS.map((option) => {
            const active = option.code === locale;
            return (
              <button
                key={option.code}
                type="button"
                role="menuitemradio"
                aria-checked={active}
                onClick={() => {
                  setLocale(option.code);
                  setOpen(false);
                }}
                className={`flex min-h-[40px] w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-start text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-brand/12 text-brand dark:bg-brand/25 dark:text-brand-soft'
                    : 'text-ink hover:bg-black/5 dark:hover:bg-white/10'
                }`}
              >
                <span className="flex items-center gap-2">
                  <span className="w-6 text-[11px] font-bold tracking-wider uppercase text-ink-muted">
                    {option.short}
                  </span>
                  <span>{option.label}</span>
                </span>
                {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
