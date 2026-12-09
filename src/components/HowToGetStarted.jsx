import { ONBOARDING_STEPS, REGISTER_URL } from '../constants/landingData';

export default function HowToGetStarted() {
  return (
    <section id="how-it-works" className="border-t border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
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
          {ONBOARDING_STEPS.map((item) => (
            <div
              key={item.step}
              className="relative rounded-3xl border border-slate-200/90 bg-[#FAF9F6] p-6 shadow-sm transition hover:border-rose-300 hover:bg-white"
            >
              <div className="flex items-center justify-between">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-rose-600 text-sm font-extrabold text-white shadow-sm shadow-rose-600/20">
                  {item.step}
                </span>
                <span className="font-jp rounded-full bg-white px-3 py-1 text-xs font-bold text-slate-500 border border-slate-200">
                  {item.jp}
                </span>
              </div>
              <h3 className="mt-5 text-lg font-extrabold text-slate-900">{item.title}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-2xl bg-rose-600 px-8 py-4 text-base font-extrabold text-white shadow-lg shadow-rose-600/20 transition hover:-translate-y-0.5 hover:bg-rose-700"
          >
            Start Step 1: Register Free Now →
          </a>
        </div>
      </div>
    </section>
  );
}