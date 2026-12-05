import { translations, type Lang } from '../i18n';

interface StatsBarProps {
  lang: Lang;
}

export function StatsBar({ lang }: StatsBarProps) {
  const stats = translations[lang].stats;

  return (
    <section className="border-b border-t border-slate-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:grid-cols-3 sm:px-6 lg:px-8">
        {stats.map((s) => (
          <div
            key={s.label}
            className="border-l-2 border-emerald-800 pl-5 rtl:border-l-0 rtl:border-r-2 rtl:pl-0 rtl:pr-5"
          >
            <div className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {s.value}
            </div>
            <div className="mt-1.5 text-xs font-bold uppercase tracking-wider text-emerald-800">
              {s.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
