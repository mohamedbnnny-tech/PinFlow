import { Ban, Film, ShieldCheck, Smartphone } from 'lucide-react';
import { useSpecularPointer } from '@/hooks/useSpecularPointer';
import { useI18n } from '@/hooks/useI18n';

const FEATURE_ICONS = [Film, Ban, Smartphone, ShieldCheck] as const;

function FeatureCard({
  icon: Icon,
  title,
  desc,
}: {
  icon: typeof Film;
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
      <span className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-brand/15 text-brand dark:bg-brand/25 dark:text-brand-soft">
        <Icon className="h-5 w-5" strokeWidth={2.1} />
      </span>
      <h3 className="text-base font-bold tracking-tight text-ink">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-muted">{desc}</p>
    </div>
  );
}

export default function Features() {
  const { t } = useI18n();

  return (
    <section id="features" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="max-w-xl">
        <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
          {t.features.heading}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-ink-muted sm:text-base">
          {t.features.subheading}
        </p>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {t.features.items.map((item, idx) => (
          <FeatureCard
            key={item.title}
            icon={FEATURE_ICONS[idx % FEATURE_ICONS.length]}
            title={item.title}
            desc={item.desc}
          />
        ))}
      </div>
    </section>
  );
}
