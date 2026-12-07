import { Ban, Film, ShieldCheck, Smartphone } from 'lucide-react';
import { useSpecularPointer } from '@/components/LiquidGlass';

const FEATURES = [
  {
    icon: Film,
    title: 'Original HD & 4K MP4',
    desc: 'PinFlow extracts the native Pinterest video stream directly so motion, audio, and frame rates stay crisp.',
  },
  {
    icon: Ban,
    title: 'Zero Watermarks',
    desc: 'Save clean Pinterest videos and Idea Pins ready for offline viewing, moodboards, or studio reference.',
  },
  {
    icon: Smartphone,
    title: 'iPhone, Android & Desktop',
    desc: 'Works smoothly inside Safari, Chrome, and Edge with no app store installs or browser extensions.',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Stateless',
    desc: 'No accounts, no download logs, and no tracking. Paste any public Pinterest video link and save instantly.',
  },
];

function FeatureCard({ icon: Icon, title, desc }: (typeof FEATURES)[number]) {
  const { ref, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLDivElement>();
  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="liquid-glass liquid-specular liquid-glass-refract glass-hover-lift rounded-3xl p-6 sm:p-7"
    >
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-soft">
        <Icon className="h-5 w-5" strokeWidth={2.1} />
      </span>
      <h3 className="text-base font-bold tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {desc}
      </p>
    </div>
  );
}

export default function Features() {
  return (
    <section id="features" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="max-w-xl">
        <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
          Built for clean Pinterest video saves
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          Minimal workflow, maximum fidelity—every Pinterest video arrives untouched in original quality.
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map((item) => (
          <FeatureCard key={item.title} {...item} />
        ))}
      </div>
    </section>
  );
}
