import { Download, Sparkles } from 'lucide-react';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Downloader from '@/components/Downloader';
import Features from '@/components/Features';
import { HeaderInstallButton, FloatingInstallButton } from '@/components/InstallPrompts';

export default function App() {
  return (
    <div className="relative flex min-h-screen flex-col overflow-x-clip">
      <BackgroundDecor />
      <Header installSlot={<HeaderInstallButton />} />

      <main className="relative z-10 flex-1">
        <section className="mx-auto max-w-6xl px-5 pt-14 pb-4 text-center sm:pt-20">
          <div className="animate-fade-up">
            <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 text-xs font-semibold text-indigo-600 dark:text-indigo-300">
              <Sparkles className="h-3.5 w-3.5" />
              Free · No watermark · No sign-up
            </span>
          </div>
          <h1
            className="mx-auto mt-6 max-w-3xl text-4xl font-extrabold leading-[1.15] tracking-tight text-slate-900 dark:text-white sm:text-6xl animate-fade-up"
            style={{ animationDelay: '80ms' }}
          >
            Download Pinterest media in{' '}
            <span className="text-gradient">stunning HD</span>
          </h1>
          <p
            className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-500 dark:text-slate-400 sm:text-lg animate-fade-up"
            style={{ animationDelay: '160ms' }}
          >
            Save videos, Idea Pins, GIFs and high-resolution images from Pinterest —
            fast, free, and in original quality.
          </p>
        </section>

        <section className="mx-auto max-w-2xl px-5 pt-8">
          <Downloader />
        </section>

        <section className="mx-auto mt-14 max-w-2xl px-5">
          <div className="glass card-hover rounded-3xl p-7 sm:p-9 text-left animate-fade-up">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white sm:text-2xl">
              Save Pinterest videos & Idea Pins the easy way
            </h2>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-500 dark:text-slate-400 sm:text-base">
              <p>
                PinSave HD is the quickest way to keep your favorite Pinterest content.
                Copy any pin link, paste it above, and press download — your media arrives
                in seconds at full original quality, with no watermarks and no limits.
              </p>
              <p>
                It works right in your browser on any phone, tablet, or computer. No app
                store, no account, no fuss — just paste, tap, and enjoy offline.
              </p>
            </div>
          </div>
        </section>

        <Features />
      </main>

      <Footer />
      <FloatingInstallButton />
    </div>
  );
}

function BackgroundDecor() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#eef1f8] via-[#f6f4fb] to-[#eef6f3] dark:from-[#0a0e1a] dark:via-[#0d1122] dark:to-[#0a141a]" />
      <div className="absolute -top-32 -left-24 h-[28rem] w-[28rem] rounded-full bg-indigo-400/25 dark:bg-indigo-600/20 blur-3xl animate-blob" />
      <div className="absolute top-1/3 -right-32 h-[26rem] w-[26rem] rounded-full bg-violet-400/25 dark:bg-violet-600/15 blur-3xl animate-blob-slow" />
      <div className="absolute -bottom-40 left-1/4 h-[24rem] w-[24rem] rounded-full bg-emerald-400/25 dark:bg-emerald-600/15 blur-3xl animate-blob" />
    </div>
  );
}
