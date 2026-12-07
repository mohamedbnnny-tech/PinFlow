import { PinFlowBrushWord, PinFlowIcon } from '@/components/PinFlowLogo';

declare const __BUILD_VERSION__: string;

export default function Footer() {
  const buildVersion = typeof __BUILD_VERSION__ !== 'undefined' ? __BUILD_VERSION__ : 'v1.0.0';

  return (
    <footer className="relative z-10 mt-24 border-t border-black/10 dark:border-white/10 pb-24 md:pb-10">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="liquid-glass flex h-8 w-8 items-center justify-center rounded-xl p-1">
              <PinFlowIcon className="h-full w-full" />
            </span>
            <PinFlowBrushWord size="sm" />
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-6 text-xs font-medium text-ink-muted"
          >
            <a href="#downloader" className="hover:text-ink transition-colors">
              Downloader
            </a>
            <a href="#how-it-works" className="hover:text-ink transition-colors">
              How It Works
            </a>
            <a href="#faq" className="hover:text-ink transition-colors">
              FAQ
            </a>
            <a href="#guides" className="hover:text-ink transition-colors">
              Guides
            </a>
            <a href="/sitemap.xml" className="hover:text-ink transition-colors">
              Sitemap
            </a>
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-2 border-t border-black/5 dark:border-white/5 pt-6 text-xs text-ink-muted sm:flex-row">
          <p>&copy; {new Date().getFullYear()} PinFlow · To Save All. Not affiliated with Pinterest.</p>
          <p className="tabular-nums">Build {buildVersion}</p>
        </div>
      </div>
    </footer>
  );
}
