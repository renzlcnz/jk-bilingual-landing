import { REGISTER_URL } from '../constants/landingData';

export default function FinalCta() {
  return (
    <section className="bg-[#080B14] py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="reveal reveal-scale relative overflow-hidden rounded-3xl border border-rose-500/25 bg-gradient-to-br from-[#1C0B19] via-[#0E152B] to-[#0A192F] px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          {/* Subtle Crimson & Gold Ambient Glows */}
          <div
            className="animate-glow-pulse pointer-events-none -left-20 -top-20 absolute h-64 w-64 rounded-full bg-rose-600/20 blur-3xl"
            aria-hidden="true"
          />
          <div
            className="animate-glow-pulse pointer-events-none -bottom-20 -right-20 absolute h-64 w-64 rounded-full bg-amber-400/10 blur-3xl"
            style={{ animationDelay: '3s' }}
            aria-hidden="true"
          />

          <p className="relative text-xs font-extrabold uppercase tracking-[0.2em] text-rose-400">
            Start Your Bilingual Career • 無料登録
          </p>

          <h2 className="relative mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Land Your Next{' '}
            <span className="bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
              Bilingual Role?
            </span>
          </h2>

          <p className="relative mx-auto mt-4 max-w-2xl text-base text-slate-300 sm:text-lg">
            Join thousands of Japanese and multilingual professionals who found rewarding careers with zero placement fees through J-K Network Services.
          </p>

          <div className="relative mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-shine group inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-rose-600/30 transition duration-200 hover:-translate-y-0.5 hover:from-rose-500 hover:to-red-500 active:scale-95 sm:w-auto"
            >
              Register Free on Bilingual Job
              <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </a>
          </div>

          <p className="relative mt-5 text-xs font-medium text-slate-400">
            Free Career Consultation • Direct Multinational Employers • 100% Free for Applicants
          </p>
        </div>
      </div>
    </section>
  );
}