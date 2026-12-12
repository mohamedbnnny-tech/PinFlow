import { useMemo, useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp } from 'lucide-react';
import { GUIDES, type GuideMeta } from '@/data/guides';
import SegmentedControl, { type SegmentOption } from '@/components/SegmentedControl';
import { useI18n } from '@/hooks/useI18n';

type CategoryFilter = 'All' | GuideMeta['category'];

const INITIAL_VISIBLE_COUNT = 6;

export default function GuidesSection() {
  const { t } = useI18n();
  const [filter, setFilter] = useState<CategoryFilter>('All');
  const [showAll, setShowAll] = useState(false);

  const filterOptions: SegmentOption<CategoryFilter>[] = useMemo(
    () => [
      { value: 'All', label: t.guides.all },
      { value: 'Video & HD', label: t.guides.video },
      { value: 'Mobile & Desktop', label: t.guides.devices },
      { value: 'Formats & Tips', label: t.guides.tips },
    ],
    [t.guides.all, t.guides.devices, t.guides.tips, t.guides.video]
  );

  const filteredGuides =
    filter === 'All' ? GUIDES : GUIDES.filter((g) => g.category === filter);

  const displayedGuides = showAll
    ? filteredGuides
    : filteredGuides.slice(0, INITIAL_VISIBLE_COUNT);

  const hiddenSeoGuides = showAll
    ? []
    : GUIDES.filter((g) => !displayedGuides.some((d) => d.slug === g.slug));

  const canExpand = filteredGuides.length > INITIAL_VISIBLE_COUNT;

  const handleFilterChange = (next: CategoryFilter) => {
    setFilter(next);
    setShowAll(false);
  };

  return (
    <section id="guides" className="mx-auto my-12 max-w-6xl px-4 sm:px-6">
      <div className="flex flex-col gap-4 border-b border-black/10 dark:border-white/10 pb-6 md:flex-row md:items-end md:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
            {t.guides.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
            {t.guides.subheading}
          </p>
        </div>

        <div className="shrink-0 overflow-x-auto max-w-full">
          <SegmentedControl
            ariaLabel="Filter PinFlow guides by topic"
            options={filterOptions}
            value={filter}
            onChange={handleFilterChange}
          />
        </div>
      </div>

      <ul className="mx-auto mt-8 grid max-w-6xl grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {displayedGuides.map((guide) => (
          <li key={guide.slug}>
            <a
              href={`/guides/${guide.slug}.html`}
              className="liquid-glass glass-hover-lift group flex h-full items-start justify-between gap-3 rounded-2xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft"
            >
              <div className="min-w-0">
                <p className="line-clamp-2 text-sm font-semibold tracking-tight text-ink group-hover:text-brand dark:group-hover:text-brand-soft transition-colors">
                  {guide.title}
                </p>
                <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-ink-muted dark:text-white/70">
                  {guide.summary}
                </p>
              </div>
              <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-brand dark:group-hover:text-brand-soft" />
            </a>
          </li>
        ))}
      </ul>

      {canExpand && (
        <div className="mt-8 flex justify-center">
          <button
            type="button"
            aria-expanded={showAll}
            onClick={() => setShowAll((prev) => !prev)}
            className="glass-pill-btn px-6 text-xs sm:text-sm font-semibold text-ink hover:text-brand dark:hover:text-brand-soft"
          >
            <span>{showAll ? t.guides.showLessGuides : t.guides.viewAllGuides}</span>
            {showAll ? (
              <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
            ) : (
              <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
            )}
          </button>
        </div>
      )}

      {/* Keep remaining internal SEO links accessible in DOM for search crawlers without visual clutter */}
      {hiddenSeoGuides.length > 0 && (
        <nav aria-label="Additional SEO guide links" aria-hidden="true" className="hidden">
          {hiddenSeoGuides.map((guide) => (
            <a key={guide.slug} href={`/guides/${guide.slug}.html`} tabIndex={-1}>
              {guide.title}
            </a>
          ))}
        </nav>
      )}
    </section>
  );
}
