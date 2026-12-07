import { useTheme } from '@/lib/theme';

/**
 * Simplified flat raspberry pushpin mark for small UI sizes (header, footer, buttons, intro).
 * Uses CSS variables exclusively — single raspberry body, metal needle, one filled highlight, zero strokes.
 */
export function PinFlowIcon({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden="true" className={className}>
      <g transform="rotate(24 32 32)">
        {/* Metal needle */}
        <path d="M30 37h4l-2 20z" style={{ fill: 'var(--color-pin-needle)' }} />
        {/* Flat raspberry pushpin body */}
        <ellipse cx="32" cy="14" rx="11.5" ry="4.5" style={{ fill: 'var(--color-brand-primary)' }} />
        <path d="M24 15.5h16l2.5 13.5H21.5z" style={{ fill: 'var(--color-brand-primary)' }} />
        <ellipse cx="32" cy="30.5" rx="15.5" ry="6" style={{ fill: 'var(--color-brand-primary)' }} />
        {/* Single clean filled specular highlight crescent */}
        <path
          d="M25.2 13.9c2.4-1.2 6.4-1.4 9.8-.6.5.1.7.8.2 1.1-.3.2-.6.2-.9.1-2.8-.6-6.1-.4-8.2.5-.5.2-1.1-.1-1.1-.6 0-.2.1-.4.2-.5z"
          style={{ fill: 'var(--color-on-brand)', opacity: 0.78 }}
        />
      </g>
    </svg>
  );
}

/**
 * Hand-lettered brush wordmark ("PinFlow") using self-hosted preloaded Kaushan Script WOFF2 subset
 * with a sleek filled raspberry accent swoosh. White in dark mode, near-black in light mode.
 */
export function PinFlowBrushWord({
  size = 'sm',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const sizeClasses =
    size === 'lg'
      ? 'text-5xl sm:text-6xl'
      : size === 'md'
      ? 'text-2xl sm:text-3xl'
      : 'text-[21px] sm:text-[24px]';

  const swooshClasses =
    size === 'lg'
      ? 'mt-1 h-2.5 w-36 sm:w-44'
      : size === 'md'
      ? 'mt-0.5 h-1.5 w-20'
      : 'mt-0.5 h-[5px] w-[72px] sm:w-[82px]';

  return (
    <span className={`inline-flex flex-col items-start leading-none select-none ${className}`}>
      <span
        className={`font-brush font-normal tracking-normal text-ink ${sizeClasses}`}
      >
        PinFlow
      </span>
      <svg
        viewBox="0 0 120 10"
        fill="none"
        aria-hidden="true"
        className={swooshClasses}
      >
        <path
          d="M3 6.5C34 1.5 82 1.2 117 5.2c1.2.1 1.4 1.6.1 1.9C82 4.5 34 5.2 4 8.6 1.8 8.9 1.2 6.8 3 6.5z"
          className="fill-brand dark:fill-brand-soft"
        />
      </svg>
    </span>
  );
}

/**
 * Large transparent brush-script wordmark lockup ("PinFlow — TO SAVE ALL")
 * for the landing hero where it has generous room.
 */
export function PinFlowWordmarkLockup({
  className = 'h-36 w-auto',
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  const { theme } = useTheme();
  const src = theme === 'dark' ? '/logo-dark.png' : '/logo-light.png';

  return (
    <img
      src={src}
      alt="PinFlow — To Save All"
      decoding={priority ? 'sync' : 'async'}
      className={`select-none object-contain ${className}`}
    />
  );
}
