import { useEffect, useState } from 'react';

const NAV_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Machinery', href: '#machinery' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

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
              src="/TK_Const.svg"
              alt="Talal Kawthar Trading & Business"
              className={`h-11 w-auto object-contain transition-all duration-300 ${
                scrolled ? '' : 'brightness-0 invert'
              }`}
            />
          </a>

          <nav className="hidden gap-7 md:flex">
            {NAV_LINKS.map((link) => (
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

        <div className="hidden items-center gap-6 md:flex">
          <span
            className={`text-[13px] font-semibold ${
              scrolled ? 'text-slate-600' : 'text-white/90'
            }`}
          >
            Oman (EN)
          </span>
          <a
            href="#contact"
            className={`rounded px-4 py-2 text-[13px] font-semibold transition ${
              scrolled
                ? 'bg-emerald-800 text-white hover:bg-emerald-900'
                : 'border border-white/40 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
            }`}
          >
            Contact Us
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
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100"
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}
