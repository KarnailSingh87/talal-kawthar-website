import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ContactForm } from './components/ContactForm';
import { translations, type Lang } from './i18n';

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [heroIdx, setHeroIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  const t = translations[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % t.heroSlides.length);
    }, 6000);
    return () => clearInterval(id);
  }, [playing, t.heroSlides.length]);

  const activeSlide = t.heroSlides[heroIdx];

  return (
    <div dir={lang === 'ar' ? 'rtl' : 'ltr'} className="min-h-screen bg-white text-slate-900">
      <Navbar lang={lang} onChangeLang={setLang} />

      {/* Full-bleed Editorial Hero matching pcl.com/ca/en */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-slate-950 pt-24 text-white">
        {t.heroSlides.map((slide, idx) => (
          <img
            key={slide.img}
            src={slide.img}
            alt={slide.tab}
            className={`animate-kenburns absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              idx === heroIdx ? 'opacity-85' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-linear-to-r from-slate-950/80 via-slate-950/35 to-transparent" />
        <div className="absolute inset-0 bg-linear-to-t from-slate-950/75 via-transparent to-slate-950/40" />

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="inline-block h-0.5 w-8 bg-amber-400" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-100">
                {activeSlide.eyebrow}
              </p>
            </div>
            <h1 className="mt-5 whitespace-pre-line text-4xl font-extrabold leading-[1.15] tracking-tight sm:text-6xl lg:text-7xl">
              {activeSlide.title}
            </h1>
            <a
              href={activeSlide.href}
              className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:text-amber-400"
            >
              <span>{activeSlide.cta}</span>
              <span aria-hidden="true">{lang === 'ar' ? '←' : '→'}</span>
            </a>
          </div>
        </div>

        {/* Bottom-left slide tabs + bottom-right circular Pause/Play (PCL style) */}
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 pb-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-6 sm:gap-10">
            {t.heroSlides.map((slide, idx) => (
              <button
                key={slide.tab}
                type="button"
                onClick={() => setHeroIdx(idx)}
                className={`border-b-2 pb-2 text-xs font-semibold transition sm:text-sm ${
                  idx === heroIdx
                    ? 'border-white text-white'
                    : 'border-transparent text-white/70 hover:text-white'
                }`}
              >
                {slide.tab}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause hero slideshow' : 'Play hero slideshow'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/60 bg-slate-950/40 text-xs font-bold text-white backdrop-blur-sm transition hover:bg-white/20"
          >
            {playing ? 'II' : '▶'}
          </button>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto grid max-w-7xl divide-y divide-slate-200 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8">
          {t.stats.map((s) => (
            <div key={s.label} className="py-8 text-center">
              <div className="text-3xl font-extrabold text-emerald-800">{s.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="border-b border-slate-200 bg-white py-16 sm:py-24">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              {t.aboutSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.aboutSection.heading}
            </h2>
            <p className="mt-4 text-base font-semibold text-slate-800">{t.aboutSection.lead}</p>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {t.aboutSection.body}
            </p>
            <ul className="mt-6 space-y-2.5 text-sm font-medium text-slate-700">
              {t.aboutSection.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-amber-500" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="overflow-hidden rounded-lg border border-slate-200 shadow-lg">
            <img
              src="/images/wa-5.webp"
              alt={t.aboutSection.heading}
              loading="lazy"
              className="h-72 w-full object-cover sm:h-96"
            />
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              {t.servicesSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.servicesSection.heading}
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {t.servicesSection.cards.map((s) => (
              <div
                key={s.title}
                className="rounded-lg border border-slate-200 bg-white p-7 shadow-sm transition hover:border-emerald-800/40 hover:shadow-md"
              >
                <h3 className="text-lg font-bold text-slate-900">{s.title}</h3>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
                  {s.items.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-700" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section id="projects" className="border-t border-slate-200 bg-slate-50 py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              {t.projectsSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              {t.projectsSection.heading}
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {t.projectsSection.items.map((p) => (
              <article
                key={p.title}
                className="group overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm transition hover:shadow-md"
              >
                <div className="overflow-hidden">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-56 w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">
                    {p.client}
                  </p>
                  <h3 className="mt-1 text-base font-bold text-slate-900">{p.title}</h3>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Fleet & Heavy Machinery */}
      <section id="machinery" className="border-t border-slate-200 bg-slate-900 py-16 text-white sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
            {t.machinerySection.eyebrow}
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            {t.machinerySection.heading}
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {t.machinerySection.items.map((item) => (
              <div
                key={item}
                className="rounded border border-slate-700 bg-slate-800/60 px-4 py-5 text-center text-sm font-semibold text-slate-100"
              >
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="bg-slate-950 py-16 text-white sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-amber-400">
              {t.contactSection.eyebrow}
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              {t.contactSection.heading}
            </h2>
            <p className="mt-4 text-sm text-slate-300 sm:text-base">
              {t.contactSection.subtitle}
            </p>
            <dl className="mt-8 space-y-4 text-sm text-slate-300">
              <div>
                <dt className="font-semibold text-white">{t.contactSection.ceoLabel}</dt>
                <dd>{t.contactSection.ceoValue}</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">{t.contactSection.addressLabel}</dt>
                <dd>{t.contactSection.addressValue}</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">{t.contactSection.phoneLabel}</dt>
                <dd dir="ltr" className="inline-block">
                  +968 9506 6063
                </dd>
              </div>
              <div>
                <dt className="font-semibold text-white">{t.contactSection.emailLabel}</dt>
                <dd>sohartech4@gmail.com</dd>
              </div>
            </dl>
          </div>
          <ContactForm lang={lang} />
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} {t.footer}
      </footer>
    </div>
  );
}
