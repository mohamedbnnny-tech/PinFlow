import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Downloader from '@/components/Downloader';
import Features from '@/components/Features';
import HowItWorks from '@/components/HowItWorks';
import FaqSection from '@/components/FaqSection';
import GuidesSection from '@/components/GuidesSection';
import LivingBackground from '@/components/LivingBackground';
import CinematicIntro from '@/components/CinematicIntro';
import MobileTabBar from '@/components/MobileTabBar';
import { PinFlowWordmarkLockup } from '@/components/PinFlowLogo';
import { ChromiumRefractionFilter } from '@/components/LiquidGlass';
import { HeaderInstallButton, InstallAppBanner, InstallGuideDialog } from '@/components/InstallPrompts';
import { AdsterraDisplayBanner, AdsterraNativeBanner, SystemeAffiliateCard } from '@/components/MonetizationSlots';
import CookieConsentBanner from '@/components/CookieConsentBanner';
import LegalModalRouter from '@/components/LegalPages';

export default function App() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col overflow-x-clip">
      <ChromiumRefractionFilter />
      <LivingBackground />
      <CinematicIntro />

      <Header installSlot={<HeaderInstallButton />} />

      <main className="relative z-10 flex-1">
        {/* Cinematic Hero Section */}
        <section className="mx-auto max-w-4xl px-4 pt-10 pb-6 text-center sm:px-6 sm:pt-16 sm:pb-8">
          {/* Large brush-script wordmark lockup ("PinFlow — TO SAVE ALL") in the hero where it has room */}
          <div className="relative mx-auto mb-5 flex justify-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-1/2 left-1/2 h-40 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-45"
              style={{
                background:
                  'radial-gradient(circle, rgba(var(--color-brand-primary-rgb), 0.45) 0%, transparent 72%)',
              }}
            />
            <PinFlowWordmarkLockup
              className="relative h-36 sm:h-44 w-auto drop-shadow-[0_10px_26px_rgba(var(--color-brand-primary-rgb),0.22)]"
              priority
            />
          </div>

          <p className="text-xs font-semibold tracking-widest text-brand dark:text-brand-soft uppercase">
            Pinterest Video Downloader · 100% Free Forever
          </p>

          <h1 className="mx-auto mt-3 max-w-3xl text-balance text-3xl font-extrabold leading-[1.08] tracking-tightest text-ink sm:text-6xl">
            Download Pinterest videos in{' '}
            <span className="text-brand dark:text-brand-soft">pure HD &amp; 4K</span>
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-lg">
            Paste any public Pinterest video or Idea Pin link below to save clean, watermark-free MP4 files directly to your device.
          </p>
        </section>

        {/* Primary Action: URL Input + Download Button */}
        <section className="mx-auto max-w-3xl px-4 sm:px-6">
          <Downloader />
        </section>

        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <AdsterraDisplayBanner />
        </div>

        <InstallAppBanner />

        <Features />
        <HowItWorks />
        <AdsterraNativeBanner />
        <FaqSection />
        <GuidesSection />
        <SystemeAffiliateCard />
      </main>

      <Footer />
      <MobileTabBar />
      <InstallGuideDialog />
      <CookieConsentBanner />
      <LegalModalRouter />
    </div>
  );
}
