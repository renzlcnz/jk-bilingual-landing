import { REGISTER_URL } from '../constants/landingData';

const ONBOARDING_STEPS = [
  {
    step: '01',
    jpLabel: '無料登録',
    title: 'Register Online in 2 Minutes',
    description:
      'Create your free applicant profile on Bilingual Job and indicate your target language, JLPT level, and preferred work setup.',
  },
  {
    step: '02',
    jpLabel: 'キャリア面談',
    title: 'Initial Screening & Career Coaching',
    description:
      'Meet with a dedicated J-K Network consultant for a quick language check, salary benchmarking, and personalized resume tips.',
  },
  {
    step: '03',
    jpLabel: '企業面接',
    title: 'Fast-Track Client Interviews',
    description:
      'Get endorsed directly to hiring managers at top Japanese and global companies—with full interview prep before every round.',
  },
  {
    step: '04',
    jpLabel: '内定・入社',
    title: 'Receive Your Offer & Onboard',
    description:
      'Compare competitive job offers with transparent compensation packages and start your new bilingual career with zero fees.',
  },
];

export default function HowToGetStarted() {
  return (
    <section
      id="how-it-works"
      className="border-t border-slate-200/80 bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-600">
            How to Get Started • 登録から内定まで
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            From Free Sign-Up to Job Offer in 4 Steps
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Our dedicated bilingual recruitment consultants guide you at every milestone.
          </p>
        </div>

        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ONBOARDING_STEPS.map((item, idx) => (
            <div
              key={item.step}
              className={`reveal reveal-delay-${idx + 1} group relative flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:bg-white hover:shadow-lg`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-rose-600 to-red-600 text-xs font-black text-white shadow-sm shadow-rose-600/25">
                    {item.step}
                  </span>
                  <span className="rounded-full border border-slate-200 bg-white px-2.5 py-1 text-[11px] font-bold text-slate-500">
                    {item.jpLabel}
                  </span>
                </div>

                <h3 className="mt-4 text-base font-extrabold leading-snug text-slate-900">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        <div className="reveal mt-9 text-center">
          <a
            href={REGISTER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-shine group inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-7 py-3.5 text-sm font-extrabold text-white shadow-lg shadow-rose-600/25 transition duration-200 hover:-translate-y-0.5 hover:from-rose-500 hover:to-red-500 active:scale-95"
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