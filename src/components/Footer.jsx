import { NAV_LINKS, REGISTER_URL } from '../constants/landingData';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Company Overview */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-rose-600 font-extrabold text-white">
                JK
              </div>
              <span className="text-lg font-extrabold text-white">J-K Network Services</span>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">
              A premier multilingual recruitment firm in the Philippines connecting Japanese, Mandarin, Korean, and European language speakers with over 700 multinational partner companies—always free for job seekers.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition hover:text-white">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Channels */}
          <div className="md:col-span-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-white">
              Official Applicant Portal
            </h3>
            <p className="mt-4 text-sm text-slate-400">
              Create your profile on Bilingual Job to unlock exclusive job matches and free career consultation.
            </p>
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center rounded-lg bg-rose-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-rose-500"
            >
              Applicant Registration Portal →
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-6 text-xs text-slate-500 sm:flex-row">
          <p>© {new Date().getFullYear()} J-K Network Services • Bilingual Job Portal. All rights reserved.</p>
          <p>Metro Manila, Philippines</p>
        </div>
      </div>
    </footer>
  );
}