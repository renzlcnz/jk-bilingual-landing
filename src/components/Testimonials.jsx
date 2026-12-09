import { TESTIMONIALS } from '../constants/landingData';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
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
          {TESTIMONIALS.map((item) => (
            <figure
              key={item.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-slate-50 p-6 sm:p-8"
            >
              <div>
                <div className="flex gap-1 text-amber-400" aria-label="5 out of 5 stars">
                  {'★★★★★'}
                </div>
                <blockquote className="mt-4 text-sm leading-relaxed text-slate-700 sm:text-base">
                  “{item.quote}”
                </blockquote>
              </div>

              <figcaption className="mt-6 border-t border-slate-200 pt-4">
                <p className="font-bold text-slate-900">{item.name}</p>
                <p className="text-xs font-semibold text-rose-600">{item.role}</p>
                <p className="mt-0.5 text-xs text-slate-500">{item.location}</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}