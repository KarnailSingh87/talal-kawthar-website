import { useEffect, useState } from 'react';
import { translations, type Lang } from '../i18n';

interface NavbarProps {
  lang: Lang;
  onChangeLang: (lang: Lang) => void;
}

export function Navbar({ lang, onChangeLang }: NavbarProps) {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const t = translations[lang].nav;

  const navLinks = [
    { label: t.services, href: '#services' },
    { label: t.projects, href: '#projects' },
    { label: t.machinery, href: '#machinery' },
    { label: t.contact, href: '#contact' },
  ];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-slate-200 bg-white/95 text-slate-900 shadow-sm backdrop-blur-md'
          : 'bg-gradient-to-b from-slate-950/70 to-transparent text-white'
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-10">
          <a href="#" className="flex items-center">
            <img
              src={scrolled ? '/TK_Const.svg' : '/TK_Const_light.svg'}
              alt="Talal Kawthar Trading & Business"
              className="h-14 w-auto object-contain transition-all duration-300"
            />
          </a>

          <nav className="hidden gap-7 md:flex">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-[13px] font-semibold tracking-wide transition-colors after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 ${
                  scrolled
                    ? 'text-slate-700 hover:text-emerald-800 after:bg-emerald-800'
                    : 'text-white/95 hover:text-white after:bg-amber-400'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <label className="sr-only" htmlFor="lang-select">
            Language
          </label>
          <div className="relative">
            <select
              id="lang-select"
              value={lang}
              onChange={(e) => onChangeLang(e.target.value as Lang)}
              className={`h-9 min-w-[112px] cursor-pointer appearance-none rounded border pl-3 pr-8 text-[13px] font-semibold transition focus:outline-none rtl:pl-8 rtl:pr-3 ${
                scrolled
                  ? 'border-slate-300 bg-white text-slate-700 hover:border-emerald-800'
                  : 'border-white/30 bg-slate-950/50 text-white hover:border-white/60'
              }`}
            >
              <option value="en" className="text-slate-900">
                English
              </option>
              <option value="ar" className="text-slate-900">
                العربية
              </option>
            </select>
            <svg
              className={`pointer-events-none absolute right-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 rtl:left-2.5 rtl:right-auto ${
                scrolled ? 'text-slate-600' : 'text-white/80'
              }`}
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path
                fillRule="evenodd"
                d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                clipRule="evenodd"
              />
            </svg>
          </div>

          <a
            href="#contact"
            className={`inline-flex h-9 min-w-[112px] items-center justify-center rounded px-4 text-[13px] font-semibold transition ${
              scrolled
                ? 'border border-emerald-800 bg-emerald-800 text-white hover:bg-emerald-900'
                : 'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
            }`}
          >
            {t.contactUs}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          className={`rounded border p-2 md:hidden ${
            scrolled ? 'border-slate-300 text-slate-700' : 'border-white/30 text-white'
          }`}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          <span className="block h-0.5 w-5 bg-current" />
          <span className="mt-1.5 block h-0.5 w-5 bg-current" />
          <span className="mt-1.5 block h-0.5 w-5 bg-current" />
        </button>
      </div>

      {open && (
        <nav className="border-t border-slate-200 bg-white px-4 py-4 text-slate-900 shadow-lg md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
            <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                onClick={() => {
                  onChangeLang('en');
                  setOpen(false);
                }}
                className={`flex-1 rounded px-3 py-2 text-xs font-bold ${
                  lang === 'en' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                English
              </button>
              <button
                type="button"
                onClick={() => {
                  onChangeLang('ar');
                  setOpen(false);
                }}
                className={`flex-1 rounded px-3 py-2 text-xs font-bold ${
                  lang === 'ar' ? 'bg-emerald-800 text-white' : 'bg-slate-100 text-slate-700'
                }`}
              >
                العربية
              </button>
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}
