import { Clapperboard, Image as ImageIcon, ShieldCheck, Zap } from 'lucide-react';

const FEATURES = [
  {
    icon: Clapperboard,
    title: 'HD Videos & Idea Pins',
    desc: 'Save Pinterest videos and Idea Pins in full original quality, ready for offline viewing.',
    gradient: 'from-indigo-500 to-violet-600',
  },
  {
    icon: ImageIcon,
    title: 'High-Res Images',
    desc: 'Grab photos at their sharpest resolution — no compression, no watermarks, ever.',
    gradient: 'from-violet-500 to-fuchsia-500',
  },
  {
    icon: Zap,
    title: 'Fast & Free',
    desc: 'Paste a link and get your media in seconds. Unlimited downloads, no sign-up needed.',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    icon: ShieldCheck,
    title: 'Private & Safe',
    desc: 'We never store your links or files. Everything is processed instantly and forgotten.',
    gradient: 'from-sky-500 to-indigo-600',
  },
];

export default function Features() {
  return (
    <section className="mx-auto mt-16 max-w-6xl px-5">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {FEATURES.map(({ icon: Icon, title, desc, gradient }, i) => (
          <div
            key={title}
            className="glass card-hover group rounded-3xl p-6 animate-fade-up"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <span
              className={`mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
            >
              <Icon className="h-5 w-5 text-white" strokeWidth={2.2} />
            </span>
            <h3 className="mb-2 font-bold text-slate-900 dark:text-white">{title}</h3>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
