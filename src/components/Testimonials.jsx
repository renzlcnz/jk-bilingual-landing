import { TESTIMONIALS } from '../constants/landingData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-rose-600">
            Success Stories
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Trusted by Placed Bilingual Professionals
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Hear how candidates across the Philippines leveled up their careers through J-K Network Services.
          </p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((item, idx) => (
            <figure
              key={item.id}
              style={{ '--reveal-delay': `${idx * 100}ms` }}
              className="reveal group flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 transition duration-300 hover:-translate-y-1.5 hover:border-rose-300 hover:bg-white hover:shadow-xl sm:p-8"
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                    {'★★★★★'}
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-rose-50 px-2.5 py-0.5 text-xs font-extrabold text-rose-600">
                      {item.badge}
                    </span>
                  )}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 flex items-center gap-3.5 border-t border-slate-200 pt-4">
                {item.initials && (
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#0B132B] text-xs font-extrabold text-white transition-colors group-hover:bg-rose-600">
                    {item.initials}
                  </span>
                )}
                <div>
                  <p className="font-bold text-slate-900">{item.name}</p>
                  <p className="text-xs font-semibold text-rose-600">{item.role}</p>
                  <p className="mt-0.5 text-xs text-slate-500">{item.location}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}