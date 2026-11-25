import { Download, Moon, Sun } from 'lucide-react';
import { useTheme } from '@/lib/theme';

export default function Header({ installSlot }: { installSlot?: React.ReactNode }) {
  const { theme, toggle } = useTheme();

  return (
    <header className="sticky top-0 z-40 border-b border-white/40 dark:border-white/5 bg-white/60 dark:bg-[#0a0e1a]/70 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5">
        <a href="#" className="group flex items-center gap-3">
          <span className="relative flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500 shadow-lg shadow-indigo-500/30 transition-transform duration-300 group-hover:scale-105 group-hover:rotate-3">
            <Download className="h-5 w-5 text-white" strokeWidth={2.4} />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-lg font-extrabold tracking-tight text-slate-900 dark:text-white">
              PinSave <span className="text-gradient">HD</span>
            </span>
            <span className="hidden text-[11px] font-medium text-slate-500 dark:text-slate-400 sm:block">
              Pinterest Media Downloader
            </span>
          </span>
        </a>

        <div className="flex items-center gap-2.5">
          {installSlot}
          <ThemeToggle theme={theme} onToggle={toggle} />
        </div>
      </div>
    </header>
  );
}

function ThemeToggle({ theme, onToggle }: { theme: string; onToggle: () => void }) {
  const isDark = theme === 'dark';

  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      className="relative flex h-9 w-[72px] items-center rounded-full border border-slate-200/80 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 backdrop-blur transition-colors duration-300 hover:border-indigo-300 dark:hover:border-indigo-500/40 focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
    >
      <span
        className={`absolute flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br shadow-md transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] ${
          isDark
            ? 'translate-x-[38px] from-indigo-500 to-violet-600 shadow-indigo-500/40'
            : 'translate-x-[3px] from-amber-400 to-orange-500 shadow-amber-500/40'
        }`}
      >
        <Sun
          className={`absolute h-3.5 w-3.5 text-white transition-all duration-300 ${
            isDark ? 'scale-0 rotate-90 opacity-0' : 'scale-100 rotate-0 opacity-100'
          }`}
        />
        <Moon
          className={`absolute h-3.5 w-3.5 text-white transition-all duration-300 ${
            isDark ? 'scale-100 rotate-0 opacity-100' : 'scale-0 -rotate-90 opacity-0'
          }`}
        />
      </span>
      <span className="pointer-events-none absolute inset-0 flex justify-between px-2.5 text-[10px] font-semibold leading-[34px] text-slate-400 dark:text-slate-500">
        <Sun className="h-3 w-3 self-center" />
        <Moon className="h-3 w-3 self-center" />
      </span>
    </button>
  );
}
