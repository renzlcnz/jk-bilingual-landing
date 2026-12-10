import { ONBOARDING_STEPS, REGISTER_URL } from '../constants/landingData';

export default function HowToGetStarted() {
  return (
    <section id="how-it-works" className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
            How to Get Started • 登録から内定まで
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            From Free Sign-Up to Job Offer in 4 Steps
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Our dedicated bilingual recruitment consultants guide you at every milestone.
          </p>
        </div>

        <div className="relative mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {ONBOARDING_STEPS.map((item, idx) => (
            <div
              key={item.step}
              style={{ '--reveal-delay': `${idx * 100}ms` }}
              className="reveal group relative rounded-3xl border border-slate-200/90 bg-[#FAF9F6] p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-rose-300 hover:bg-white hover:shadow-lg"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-sm font-extrabold text-white shadow-sm shadow-rose-600/20 transition-transform duration-300 group-hover:rotate-6 group-hover:scale-110">
                  {item.step}
                </span>
                <span className="font-jp rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-bold text-slate-500 transition-colors group-hover:border-rose-200 group-hover:text-rose-600">
                  {item.jp}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-slate-900 transition-colors group-hover:text-rose-600">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="reveal mt-12 text-center" style={{ '--reveal-delay': '250ms' }}>
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine group inline-flex items-center justify-center rounded-2xl bg-rose-600 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-rose-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-700 active:scale-95"
          >
            Start Step 1: Register Free Now
            <span className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </a>
        </div>
      </div>
    </section>
  );
}