import { useLayoutEffect, useRef, useState } from 'react';

export interface SegmentOption<T extends string> {
  value: T;
  label: string;
}

interface SegmentedControlProps<T extends string> {
  options: SegmentOption<T>[];
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  className?: string;
}

/**
 * iOS Liquid Glass segmented control with a sliding refractive bubble.
 */
export default function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = '',
}: SegmentedControlProps<T>) {
  const containerRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [bubble, setBubble] = useState({ left: 4, width: 0, ready: false });

  useLayoutEffect(() => {
    const idx = options.findIndex((o) => o.value === value);
    const activeBtn = btnRefs.current[idx];
    if (!activeBtn) return;

    const update = () => {
      setBubble({
        left: activeBtn.offsetLeft,
        width: activeBtn.offsetWidth,
        ready: true,
      });
    };

    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, [options, value]);

  return (
    <div
      ref={containerRef}
      role="tablist"
      aria-label={ariaLabel}
      className={`liquid-glass relative inline-flex max-w-full items-center rounded-full p-1 ${className}`}
    >
      {bubble.ready && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-1 bottom-1 rounded-full bg-surface/90 dark:bg-white/15 shadow-[inset_0_1px_0_rgba(255,255,255,0.85),0_2px_10px_rgba(0,0,0,0.14)] transition-all duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            left: `${bubble.left}px`,
            width: `${bubble.width}px`,
          }}
        />
      )}

      {options.map((opt, idx) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[idx] = el;
            }}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(opt.value)}
            className={`relative z-10 min-h-[44px] rounded-full px-3.5 sm:px-4 text-xs sm:text-sm font-semibold whitespace-nowrap transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft ${
              selected
                ? 'text-brand dark:text-brand-soft'
                : 'text-ink-muted hover:text-ink'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
