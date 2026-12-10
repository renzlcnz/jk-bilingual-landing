import { useEffect, useState } from 'react';
import { NAV_LINKS, REGISTER_URL } from '../constants/landingData';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 20);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(docHeight > 0 ? Math.min(Math.max(y / docHeight, 0), 1) : 0);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#080B14]/90 shadow-lg shadow-black/20 backdrop-blur-xl'
          : 'bg-transparent'
      }`}
    >
      {/* Top Scroll Progress Bar */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-[2.5px] origin-left bg-gradient-to-r from-rose-500 via-amber-400 to-rose-600 transition-transform duration-150 ease-out"
        style={{ transform: `scaleX(${scrollProgress})` }}
        aria-hidden="true"
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6 lg:px-8">
        {/* Left: Emblem + Brand Name */}
        <a href="#" className="group flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-rose-600 via-red-600 to-amber-500 text-xs font-black text-white shadow-md shadow-rose-600/30 transition-transform duration-300 group-hover:-rotate-6 group-hover:scale-110">
            JK
          </span>
          <span className="text-base font-extrabold tracking-wide text-white transition-colors group-hover:text-rose-200">
            Bilingual Job
          </span>
        </a>

        {/* Right: Clean Links + Compact CTA */}
        <div className="hidden items-center gap-7 md:flex">
          <nav className="flex items-center gap-6" aria-label="Primary">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="group relative py-1 text-sm font-medium text-slate-300 transition-colors duration-200 hover:text-white"
              >
                {link.label}
                <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-rose-500 to-amber-400 transition-transform duration-300 ease-out group-hover:scale-x-100" />
              </a>
            ))}
          </nav>

          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-5 py-2 text-xs font-bold uppercase tracking-wider text-white shadow-md shadow-rose-600/25 transition duration-200 hover:-translate-y-0.5 hover:from-rose-500 hover:to-red-500 active:scale-95"
          >
            Register Free
          </a>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 p-2 text-slate-200 transition hover:bg-white/10 active:scale-95 md:hidden"
          aria-expanded={mobileOpen}
          aria-label="Toggle navigation menu"
        >
          <svg
            className={`h-6 w-6 transition-transform duration-300 ${mobileOpen ? 'rotate-90' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
          >
            {mobileOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Smooth Mobile Dropdown */}
      <div
        className={`grid overflow-hidden transition-all duration-300 ease-out md:hidden ${
          mobileOpen ? 'grid-rows-[1fr] border-t border-white/10 opacity-100' : 'grid-rows-[0fr] opacity-0'
        }`}
      >
        <div className="min-h-0 bg-[#080B14]/95 px-4 backdrop-blur-xl">
          <div className="flex flex-col space-y-2 pb-5 pt-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-medium text-slate-200 transition hover:bg-white/10 hover:text-white"
              >
                {link.label}
              </a>
            ))}
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine mt-2 inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-4 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm hover:from-rose-500 hover:to-red-500"
            >
              Register Free →
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}