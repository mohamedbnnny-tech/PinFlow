import { Download, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative mt-20 border-t border-slate-200/60 dark:border-white/5">
      <div className="mx-auto max-w-6xl px-5 py-10">
        <div className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-violet-600">
              <Download className="h-4 w-4 text-white" strokeWidth={2.4} />
            </span>
            <span className="font-bold text-slate-900 dark:text-white">PinSave HD</span>
          </div>
          <p className="flex items-center gap-1.5 text-sm text-slate-500 dark:text-slate-400">
            Crafted with <Heart className="h-3.5 w-3.5 fill-rose-500 text-rose-500" /> for pinners everywhere
          </p>
        </div>
        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500 sm:text-left">
          &copy; {new Date().getFullYear()} PinSave Media Tools. All rights reserved. Not affiliated with Pinterest.
        </p>
      </div>
    </footer>
  );
}
