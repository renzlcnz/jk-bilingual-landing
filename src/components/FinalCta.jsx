import { REGISTER_URL } from '../constants/landingData';

export default function FinalCta() {
  return (
    <section className="bg-slate-900 py-16 sm:py-20">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-rose-600 to-red-700 px-6 py-12 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Ready to Land Your Next Bilingual Role?
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-rose-100 sm:text-lg">
            Join thousands of Japanese and multilingual professionals who found rewarding careers with zero placement fees through J-K Network Services.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={REGISTER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center rounded-xl bg-white px-8 py-4 text-base font-extrabold text-rose-700 shadow-lg transition hover:bg-slate-100 sm:w-auto"
            >
              Register Free on Bilingual Job →
            </a>
          </div>

          <p className="mt-4 text-xs font-medium text-rose-200">
            Free Career Consultation • Direct Multinational Employers • 100% Free for Applicants
          </p>
        </div>
      </div>
    </section>
  );
}