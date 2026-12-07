import { ClipboardPaste, Copy, Download } from 'lucide-react';
import { useSpecularPointer } from '@/components/LiquidGlass';

const STEPS = [
  {
    num: '01',
    icon: Copy,
    title: 'Copy Pinterest video link',
    desc: 'Open any Pinterest video or Idea Pin, tap Share, and choose Copy Link.',
  },
  {
    num: '02',
    icon: ClipboardPaste,
    title: 'Paste into PinFlow',
    desc: 'Tap Paste in the input bar above and let PinFlow resolve the HD MP4 stream.',
  },
  {
    num: '03',
    icon: Download,
    title: 'Save directly to device',
    desc: 'Tap Download Pinterest Video in the glass sheet to keep the file offline.',
  },
];

function StepCard({ num, icon: Icon, title, desc }: (typeof STEPS)[number]) {
  const { ref, onPointerMove, onPointerLeave } = useSpecularPointer<HTMLDivElement>();
  return (
    <div
      ref={ref}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="liquid-glass liquid-specular liquid-glass-refract glass-hover-lift rounded-3xl p-6 sm:p-7"
    >
      <div className="flex items-center justify-between">
        <span className="text-xs font-bold tracking-widest text-brand dark:text-brand-soft tabular-nums">
          {num}
        </span>
        <Icon className="h-4 w-4 text-ink-muted" />
      </div>
      <h3 className="mt-4 text-base font-bold tracking-tight text-ink">
        {title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">
        {desc}
      </p>
    </div>
  );
}

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="max-w-xl">
        <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
          How PinFlow works
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          Three fast steps from any Pinterest pin to an offline MP4 video.
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {STEPS.map((step) => (
          <StepCard key={step.num} {...step} />
        ))}
      </div>
    </section>
  );
}
