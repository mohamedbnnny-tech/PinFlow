import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { GUIDES, type GuideMeta } from '@/data/guides';
import SegmentedControl, { type SegmentOption } from '@/components/SegmentedControl';

type CategoryFilter = 'All' | GuideMeta['category'];

const FILTER_OPTIONS: SegmentOption<CategoryFilter>[] = [
  { value: 'All', label: 'All' },
  { value: 'Video & HD', label: 'Video' },
  { value: 'Mobile & Desktop', label: 'Devices' },
  { value: 'Formats & Tips', label: 'Tips' },
];

export default function GuidesSection() {
  const [filter, setFilter] = useState<CategoryFilter>('All');

  const visibleGuides =
    filter === 'All' ? GUIDES : GUIDES.filter((g) => g.category === filter);

  return (
    <section id="guides" className="mx-auto mt-20 max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-black/10 dark:border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
            Popular Guides &amp; Tutorials
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            Step-by-step walkthroughs for downloading Pinterest videos on iPhone, Android, Mac, and Windows.
          </p>
        </div>

        <div className="shrink-0 overflow-x-auto max-w-full">
          <SegmentedControl
            ariaLabel="Filter PinFlow guides by topic"
            options={FILTER_OPTIONS}
            value={filter}
            onChange={setFilter}
          />
        </div>
      </div>

      <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {visibleGuides.map((guide) => (
          <li key={guide.slug}>
            <a
              href={`/guides/${guide.slug}.html`}
              className="liquid-glass glass-hover-lift group flex min-h-[68px] items-start justify-between gap-3 rounded-2xl p-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
            >
              <div className="min-w-0">
                <p className="text-sm font-semibold tracking-tight text-ink group-hover:text-brand dark:group-hover:text-brand-soft transition-colors">
                  {guide.title}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {guide.summary}
                </p>
              </div>
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand dark:group-hover:text-brand-soft" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
