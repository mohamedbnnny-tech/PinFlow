import { useState } from 'react';
import { Bell, Download, X, Sparkles } from 'lucide-react';
import { usePwaInstall } from '@/hooks/usePwaInstall';

export function HeaderInstallButton() {
  const { canInstall, install } = usePwaInstall();
  if (!canInstall) return null;

  return (
    <button
      onClick={install}
      className="hidden items-center gap-2 rounded-full bg-gradient-to-r from-emerald-500 to-teal-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-emerald-500/30 transition-all duration-300 hover:shadow-lg hover:shadow-emerald-500/40 hover:-translate-y-0.5 sm:inline-flex"
    >
      <Download className="h-4 w-4" />
      Install App
    </button>
  );
}

export function FloatingInstallButton() {
  const { canInstall, installed, install } = usePwaInstall();
  const [dismissed, setDismissed] = useState(false);

  if (!canInstall || installed || dismissed) return null;

  return (
    <div className="fixed inset-x-4 bottom-4 z-50 mx-auto max-w-md animate-fade-up sm:left-auto sm:right-6 sm:mx-0 sm:bottom-6">
      <div className="glass flex items-center gap-3 rounded-2xl p-4 shadow-glass dark:shadow-glass-dark">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-indigo-600 via-violet-600 to-emerald-500 shadow-lg shadow-indigo-500/30 animate-float">
          <Sparkles className="h-5 w-5 text-white" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            Install PinSave HD
          </p>
          <p className="truncate text-xs text-slate-500 dark:text-slate-400">
            Add to your home screen for one-tap access
          </p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <button
            onClick={() => setDismissed(true)}
            aria-label="Dismiss"
            className="flex h-9 w-9 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 dark:hover:bg-white/10 hover:text-slate-600 dark:hover:text-slate-300"
          >
            <X className="h-4 w-4" />
          </button>
          <button
            onClick={install}
            className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-indigo-600 to-violet-600 px-4 py-2 text-sm font-semibold text-white shadow-md shadow-indigo-500/30 transition-all duration-300 hover:shadow-lg hover:-translate-y-0.5"
          >
            <Bell className="h-3.5 w-3.5" />
            Install
          </button>
        </div>
      </div>
    </div>
  );
}
