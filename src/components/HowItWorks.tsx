import { ClipboardPaste, Copy, Download } from 'lucide-react';
import { useSpecularPointer } from '@/hooks/useSpecularPointer';
import { useI18n } from '@/hooks/useI18n';

const STEP_META = [
  { num: '01', icon: Copy },
  { num: '02', icon: ClipboardPaste },
  { num: '03', icon: Download },
] as const;

function StepCard({
  num,
  icon: Icon,
  title,
  desc,
}: {
  num: string;
  icon: typeof Copy;
  title: string;
  desc: string;
}) {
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
      <h3 className="mt-4 text-base font-bold tracking-tight text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
    </div>
  );
}

export default function HowItWorks() {
  const { t } = useI18n();

  return (
    <section id="how-it-works" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="max-w-xl">
        <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
          {t.howItWorks.heading}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          {t.howItWorks.subheading}
        </p>
      </div>

      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {t.howItWorks.steps.map((step, idx) => {
          const meta = STEP_META[idx % STEP_META.length];
          return (
            <StepCard
              key={meta.num}
              num={meta.num}
              icon={meta.icon}
              title={step.title}
              desc={step.desc}
            />
          );
        })}
      </div>
    </section>
  );
}
