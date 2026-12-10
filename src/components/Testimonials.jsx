import { TESTIMONIALS } from '../constants/landingData';

export default function Testimonials() {
  return (
    <section
      id="stories"
      className="border-t border-slate-200/80 bg-[#FAF9F6] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-rose-600">
            Success Stories
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by Placed Bilingual Professionals
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Hear how candidates across the Philippines leveled up their careers through J-K Network Services.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((story, idx) => (
            <article
              key={story.name}
              className={`reveal reveal-delay-${idx + 1} flex flex-col justify-between rounded-2xl border border-slate-200/90 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-200 hover:shadow-lg`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                    <span>★</span>
                  </div>
                  <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-[11px] font-extrabold text-rose-700">
                    {story.jlpt}
                  </span>
                </div>

                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700">
                  “{story.quote}”
                </blockquote>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-slate-100 pt-4">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B132B] text-xs font-extrabold text-white">
                  {story.initials}
                </span>
                <div>
                  <p className="text-sm font-extrabold text-slate-900">{story.name}</p>
                  <p className="text-xs font-medium text-rose-600">{story.role}</p>
                  <p className="text-[11px] text-slate-500">{story.location}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}