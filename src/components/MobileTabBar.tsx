import { BookOpen, Download, HelpCircle, Layers } from 'lucide-react';

const TABS = [
  { href: '#downloader', label: 'Download', icon: Download },
  { href: '#how-it-works', label: 'Steps', icon: Layers },
  { href: '#faq', label: 'FAQ', icon: HelpCircle },
  { href: '#guides', label: 'Guides', icon: BookOpen },
];

/**
 * Floating iOS Liquid Glass tab bar for mobile thumb reach with safe-area padding.
 */
export default function MobileTabBar() {
  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-0 z-30 pb-safe md:hidden"
    >
      <div className="liquid-glass liquid-glass-refract mx-auto grid max-w-md grid-cols-4 rounded-full p-1">
        {TABS.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-semibold text-ink transition-colors active:scale-95 hover:text-brand dark:hover:text-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
