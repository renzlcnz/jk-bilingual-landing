import { useState } from 'react';
import { NAV_LINKS, REGISTER_URL } from '../constants/landingData';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0B132B]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Official J-K Network Services Logo + Brand Wordmark */}
        <a href="#" className="flex items-center gap-3 text-white">
          <span className="flex h-10 items-center justify-center rounded-xl bg-white px-2.5 py-1 shadow-sm ring-1 ring-white/20">
            <img
              src="/jk-logo.svg"
              alt="J-K Network Services"
              className="h-8 w-auto object-contain"
            />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-extrabold tracking-tight sm:text-lg">
              Bilingual Job
            </span>
            <span className="hidden text-[11px] font-medium text-slate-400 sm:block">
              by J-K Network Services
            </span>
          </div>
        </a>

        {/* Desktop Nav Links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Main Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-300 transition hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Primary CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine rounded-full bg-rose-600 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-rose-600/30 transition hover:-translate-y-0.5 hover:bg-rose-500 active:scale-95"
          >
            Register Free
          </a>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-300 hover:bg-white/10 hover:text-white md:hidden"
          aria-expanded={menuOpen}
          aria-label="Toggle navigation menu"
        >
          <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Dropdown */}
      {menuOpen && (
        <div className="border-t border-white/10 bg-[#0B132B] px-4 pb-5 pt-3 md:hidden">
          <nav className="flex flex-col space-y-3" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-200 hover:bg-white/10"
              >
                {link.label}
              </a>
            ))}
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-full bg-rose-600 py-3 text-center text-sm font-extrabold text-white shadow-md hover:bg-rose-500"
            >
              Register Free on Bilingual Job →
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}