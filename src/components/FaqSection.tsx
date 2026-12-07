import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

const FAQS = [
  {
    q: 'Is PinFlow free for downloading Pinterest videos?',
    a: 'Yes. PinFlow is completely free with unlimited Pinterest video downloads, zero watermarks, and no account required.',
  },
  {
    q: 'Does PinFlow save Pinterest videos in HD or 4K?',
    a: 'PinFlow retrieves the highest-resolution MP4 video stream available from Pinterest for every pin without artificial downscaling.',
  },
  {
    q: 'How do I download Pinterest videos on iPhone?',
    a: 'Copy the pin link from Pinterest, paste it into PinFlow in Safari, tap Download, and save the MP4 into your Files app or Photos.',
  },
  {
    q: 'Are Idea Pins and pin.it short links supported?',
    a: 'Yes. Standard pinterest.com/pin/ links, Idea Pins, and mobile pin.it short URLs all resolve automatically.',
  },
];

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="mx-auto mt-20 max-w-4xl px-4 sm:px-6">
      <div className="text-center">
        <h2 className="text-2xl font-extrabold tracking-tighter text-ink sm:text-3xl">
          Frequently asked questions
        </h2>
        <p className="mt-2 text-sm text-ink-muted sm:text-base">
          Quick answers about Pinterest video formats, iOS Safari, and link support.
        </p>
      </div>

      <div className="mt-8 space-y-3">
        {FAQS.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={item.q}
              className="liquid-glass rounded-3xl transition-colors"
            >
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="flex min-h-[52px] w-full items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-soft rounded-3xl sm:px-6"
              >
                <span className="text-sm font-bold tracking-tight text-ink sm:text-base">
                  {item.q}
                </span>
                <ChevronDown
                  className={`h-4 w-4 shrink-0 text-brand dark:text-brand-soft transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              {isOpen && (
                <p className="border-t border-black/5 dark:border-white/10 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
