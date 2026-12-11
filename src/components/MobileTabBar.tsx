import { BookOpen, Download, HelpCircle, Layers } from 'lucide-react';
import { useI18n } from '@/hooks/useI18n';

/**
 * Floating iOS Liquid Glass tab bar for mobile thumb reach with safe-area padding.
 */
export default function MobileTabBar() {
  const { t } = useI18n();

  const tabs = [
    { href: '#downloader', label: t.downloader.downloadBtn, icon: Download },
    { href: '#how-it-works', label: t.nav.steps, icon: Layers },
    { href: '#faq', label: t.nav.faq, icon: HelpCircle },
    { href: '#guides', label: t.nav.guides, icon: BookOpen },
  ];

  return (
    <nav
      aria-label="Mobile quick navigation"
      className="fixed inset-x-3 bottom-0 z-30 pb-safe md:hidden"
    >
      <div className="liquid-glass liquid-glass-refract mx-auto grid max-w-md grid-cols-4 rounded-full p-1">
        {tabs.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="flex min-h-[44px] flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1 text-[11px] font-semibold text-ink transition-colors active:scale-95 hover:text-brand dark:hover:text-brand-soft focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
          >
            <Icon className="h-4 w-4" />
            <span className="truncate max-w-full">{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
