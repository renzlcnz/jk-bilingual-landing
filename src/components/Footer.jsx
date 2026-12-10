import { NAV_LINKS, REGISTER_URL } from '../constants/landingData';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#080B14] text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 text-white">
              <span className="inline-flex items-center justify-center rounded-xl bg-white px-3 py-1.5 shadow-sm">
                <img
                  src="/jk-logo.svg"
                  alt="J-K Network Services"
                  className="h-9 w-auto object-contain"
                />
              </span>
              <div>
                <span className="block text-base font-extrabold tracking-tight">
                  J-K Network Services
                </span>
                <span className="block text-xs text-slate-400">
                  Bilingual Job Portal
                </span>
              </div>
            </div>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-slate-400">
              A premier multilingual recruitment firm in the Philippines connecting Japanese, Mandarin, Korean, and European language speakers with over 700 multinational partner companies—always free for job seekers.
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-white">
              Quick Links
            </p>
            <ul className="mt-3 space-y-2 text-xs">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Portal CTA */}
          <div>
            <p className="text-xs font-extrabold uppercase tracking-wider text-white">
              Official Applicant Portal
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Create your profile on Bilingual Job to unlock exclusive job matches and free career consultation.
            </p>
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white transition hover:bg-rose-500"
            >
              Applicant Registration Portal →
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} J-K Network Services • Bilingual Job Landing Page. All rights reserved.
        </div>
      </div>
    </footer>
  );
}