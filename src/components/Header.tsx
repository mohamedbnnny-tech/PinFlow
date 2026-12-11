import { useEffect, useState, type MouseEvent } from 'react';
import { Moon, Sun } from 'lucide-react';
import { PinFlowBrushWord, PinFlowIcon } from '@/components/PinFlowLogo';
import LanguageSwitcher from '@/components/LanguageSwitcher';
import { useTheme } from '@/hooks/useTheme';
import { useI18n } from '@/hooks/useI18n';

export default function Header({ installSlot }: { installSlot?: React.ReactNode }) {
  const { theme, toggle } = useTheme();
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const isDark = theme === 'dark';

  const handleToggle = (e: MouseEvent<HTMLButtonElement>) => {
    toggle(e);
  };

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled ? 'pt-2 px-3 sm:px-6' : 'pt-0 px-0'
      }`}
    >
      <div
        className={`mx-auto flex max-w-6xl items-center justify-between gap-2 sm:gap-4 transition-all duration-300 ${
          scrolled
            ? 'liquid-glass liquid-glass-refract rounded-full px-3.5 sm:px-6 py-1.5 sm:py-2'
            : 'bg-transparent px-3.5 sm:px-6 py-2.5 sm:py-3'
        }`}
      >
        <a
          href="#top"
          aria-label="PinFlow Home"
          className="group flex items-center gap-2 whitespace-nowrap shrink-0 rounded-full min-h-[44px] pr-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
        >
          <span className="liquid-glass flex h-9 w-9 shrink-0 items-center justify-center rounded-xl p-1 transition-transform duration-300 group-hover:scale-105">
            <PinFlowIcon className="h-full w-full" />
          </span>
          <PinFlowBrushWord size="sm" />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-ink-muted"
        >
          <a
            href="#downloader"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft rounded-full px-2"
          >
            {t.nav.downloader}
          </a>
          <a
            href="#how-it-works"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft rounded-full px-2"
          >
            {t.nav.howItWorks}
          </a>
          <a
            href="#faq"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft rounded-full px-2"
          >
            {t.nav.faq}
          </a>
          <a
            href="#guides"
            className="inline-flex min-h-[44px] items-center whitespace-nowrap shrink-0 transition-colors hover:text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft rounded-full px-2"
          >
            {t.nav.guides}
          </a>
        </nav>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {installSlot}
          <LanguageSwitcher />
          <button
            type="button"
            onClick={handleToggle}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className="glass-pill-btn min-w-[44px] px-2.5 sm:px-3 text-xs font-semibold text-ink"
          >
            <span className="relative flex h-4 w-4 items-center justify-center" aria-hidden="true">
              <Sun
                className={`absolute h-4 w-4 text-brand-soft transition-all duration-300 ${
                  isDark ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-0 opacity-0'
                }`}
              />
              <Moon
                className={`absolute h-4 w-4 text-brand transition-all duration-300 ${
                  isDark ? 'rotate-90 scale-0 opacity-0' : 'rotate-0 scale-100 opacity-100'
                }`}
              />
            </span>
            <span className="hidden sm:inline">{isDark ? t.nav.light : t.nav.dark}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
