import { REGISTER_URL, WHY_JOIN_ITEMS } from '../constants/landingData';

export default function WhyJoin() {
  return (
    <section id="why-join" className="bg-washi-grid bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
              Why Join Bilingual Job • 選ばれる理由
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Designed Around Bilingual Talent
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            We remove guesswork and placement fees—giving you direct endorsements and personalized coaching from recruiters who understand Japanese corporate culture.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {WHY_JOIN_ITEMS.map((item, idx) => (
            <div
              key={item.id}
              style={{ '--reveal-delay': `${idx * 90}ms` }}
              className="reveal group relative flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-rose-300 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="font-jp rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1 text-xs font-bold text-rose-600 transition-transform duration-300 group-hover:scale-105">
                    {item.jpTag}
                  </span>
                  <span className="text-xs font-extrabold text-slate-300 transition-colors group-hover:text-rose-300">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold text-slate-900 transition-colors group-hover:text-rose-600">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{item.description}</p>
              </div>

              <div className="mt-6 border-t border-slate-100 pt-4">
                <p className="text-xs font-semibold text-emerald-700">✓ {item.highlight}</p>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center text-sm font-bold text-slate-900 transition group-hover:text-rose-600"
                >
                  Register Free
                  <span className="ml-1.5 transition-transform duration-200 group-hover:translate-x-1.5">
                    →
                  </span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}