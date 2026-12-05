import { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { ContactForm } from './components/ContactForm';

const HERO_SLIDES = [
  {
    eyebrow: 'OMAN OIL & GAS',
    title: 'Pipeline & Mechanical\nConstruction\nExcellence',
    cta: 'EXPLORE OUR WORK',
    href: '#projects',
    tab: 'Mechanical & Pipeline',
    img: '/images/wa-2.webp',
  },
  {
    eyebrow: 'INFRASTRUCTURE',
    title: 'Civil Works &\nField Engineering\nAcross Oman',
    cta: 'VIEW SERVICES',
    href: '#services',
    tab: 'Civil & Infrastructure',
    img: '/images/wa-3.webp',
  },
  {
    eyebrow: 'TURNKEY DELIVERY',
    title: 'Building &\nPDO-Specified\nFleet Operations',
    cta: 'PARTNER WITH US',
    href: '#contact',
    tab: 'Building & Fleet',
    img: '/images/wa-4.webp',
  },
];

const STATS = [
  { value: '4+', label: 'Core Engineering Divisions' },
  { value: 'PDO', label: 'Specified Fleet & Machinery' },
  { value: 'Oman', label: 'Oil, Gas & Infrastructure Reach' },
];

const SERVICES = [
  {
    title: 'Mechanical & Pipeline Works',
    items: [
      'Flow line welding & spool fabrication',
      'HDPE pipeline fusion, pulling & installation',
      'Hook-up fabrication, box-up & commissioning',
      'Pipeline pigging & hydrotesting',
    ],
  },
  {
    title: 'Civil & Infrastructure Works',
    items: [
      'Manual & mechanical excavation, earthwork & FOC trenching',
      'Transformer, VFD, RTO & earthing pit foundations',
      'HV/LV electrical & instrument cable laying',
      'Graded road construction, resheeting & ramp crossings',
    ],
  },
  {
    title: 'Building Construction',
    items: [
      'PCC, RCC, steel, shuttering, column, beam & slab works',
      'Holding & irrigation tanks, boundary walls',
      'Interlock, tiles & marble installation',
      'MEP, HVAC, plumbing, electrical & maintenance',
    ],
  },
];

const PROJECTS = [
  {
    title: 'Hook-Up, Box-Up & Civil/Mechanical Works',
    client: 'Al Barka Company — Bahja & Rima Site',
    img: '/images/project-p6.webp',
  },
  {
    title: 'Flow Line Welding',
    client: 'AHPS Company — Yibal Site',
    img: '/images/project-p7.webp',
  },
  {
    title: 'Gas Line Pipeline Welding',
    client: 'Galfar Company — Qarn Al Alam',
    img: '/images/project-p8.webp',
  },
  {
    title: 'Air Pigging Operations',
    client: 'AHPS Company — Lekhwair Site',
    img: '/images/project-p9.webp',
  },
  {
    title: 'HDPE Fusion & Pulling Installation',
    client: 'AHPS Company — Lekhwair Site',
    img: '/images/project-p10.webp',
  },
  {
    title: 'Water Pipeline Networks & FOC Trenching',
    client: 'Industrial & Infrastructure Sites, Oman',
    img: '/images/project-p20.webp',
  },
];

const MACHINERY = [
  'Tipper',
  'Tankers',
  'Trailers',
  'Pickup & Canter',
  'JCB Backhoe',
  'Shovel & Grader',
  'Excavator',
  'Boom Loader & HIAB',
];

export default function App() {
  const [heroIdx, setHeroIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => {
      setHeroIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(id);
  }, [playing]);

  const activeSlide = HERO_SLIDES[heroIdx];

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar />

      {/* Full-bleed Editorial Hero matching pcl.com/ca/en */}
      <section className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-slate-950 pt-24 text-white">
        {HERO_SLIDES.map((slide, idx) => (
          <img
            key={slide.img}
            src={slide.img}
            alt={slide.tab}
            className={`animate-kenburns absolute inset-0 h-full w-full object-cover transition-opacity duration-1000 ${
              idx === heroIdx ? 'opacity-85' : 'opacity-0'
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-slate-950/80 via-slate-950/35 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-transparent to-slate-950/40" />

        {/* Right-edge PCL-style geometric yellow & green accent */}
        <div className="pointer-events-none absolute right-0 top-1/2 hidden -translate-y-1/2 lg:block">
          <svg width="160" height="320" viewBox="0 0 160 320" fill="none" aria-hidden="true">
            <polygon points="40,0 160,110 160,210 110,210 0,100 0,0" fill="#eab308" fillOpacity="0.88" />
            <polygon points="160,150 160,320 40,320 110,210" fill="#047857" fillOpacity="0.92" />
          </svg>
        </div>

        <div className="relative mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-4">
              <span className="inline-block h-0.5 w-8 bg-amber-400" />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-100">
                {activeSlide.eyebrow}
              </p>
            </div>
            <h1 className="mt-5 whitespace-pre-line text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
              {activeSlide.title}
            </h1>
            <a
              href={activeSlide.href}
              className="mt-8 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:text-amber-400"
            >
              <span>{activeSlide.cta}</span>
              <span aria-hidden="true">&rarr;</span>
            </a>
          </div>
        </div>

        {/* Bottom-left slide tabs + bottom-right circular Pause/Play (PCL style) */}
        <div className="relative mx-auto flex w-full max-w-7xl items-center justify-between px-4 pb-8 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-6 sm:gap-10">
            {HERO_SLIDES.map((slide, idx) => (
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
          {STATS.map((s) => (
            <div key={s.label} className="py-8 text-center">
              <div className="text-3xl font-extrabold text-emerald-800">{s.value}</div>
              <div className="mt-1 text-sm font-medium text-slate-600">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-emerald-800">
              What We Do
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Comprehensive Contracting Solutions
            </h2>
          </div>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {SERVICES.map((s) => (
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
              Featured Projects
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Proven Execution Across Oman
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {PROJECTS.map((p) => (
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
            Logistics &amp; Equipment
          </p>
          <h2 className="mt-2 text-2xl font-extrabold sm:text-3xl">
            PDO-Specified Vehicles &amp; Heavy Machinery Rental
          </h2>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {MACHINERY.map((item) => (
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
              Get in Touch
            </p>
            <h2 className="mt-2 text-3xl font-extrabold sm:text-4xl">
              Let&apos;s Build Together
            </h2>
            <p className="mt-4 text-sm text-slate-300 sm:text-base">
              Reach out to our team for Civil, Mechanical, Pipeline, or Heavy Machinery
              requirements.
            </p>
            <dl className="mt-8 space-y-4 text-sm text-slate-300">
              <div>
                <dt className="font-semibold text-white">CEO</dt>
                <dd>Mr. Mohammad</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Address</dt>
                <dd>Excellence Offices Ghala, Floor No. 03, Office No. 301, 3rd Floor</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Phone</dt>
                <dd>+968 9506 6063</dd>
              </div>
              <div>
                <dt className="font-semibold text-white">Email</dt>
                <dd>sohartech4@gmail.com</dd>
              </div>
            </dl>
          </div>
          <ContactForm />
        </div>
      </section>

      <footer className="border-t border-slate-800 bg-slate-950 py-8 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} Talal Kawthar Trading &amp; Business. All rights reserved.
      </footer>
    </div>
  );
}
