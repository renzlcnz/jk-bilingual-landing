import { useEffect, useState } from 'react';
import { FEATURED_JOBS, REGISTER_URL } from '../constants/landingData';

const CATEGORIES = ['All', 'IT & Tech Support', 'Customer Support', 'Finance & Accounting', 'Admin & HR'];

export default function FeaturedJobs() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeJob, setActiveJob] = useState(null);

  const filteredJobs =
    selectedCategory === 'All'
      ? FEATURED_JOBS
      : FEATURED_JOBS.filter((job) =>
          job.category.toLowerCase().includes(selectedCategory.split(' ')[0].toLowerCase())
        );

  useEffect(() => {
    if (!activeJob) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveJob(null);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeJob]);

  return (
    <section id="featured-jobs" className="bg-washi-grid bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
              Featured Bilingual Jobs • 注目求人
            </p>
            <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
              Curated Roles Hiring Now
            </h2>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-200 active:scale-95 sm:text-sm ${
                  selectedCategory === category
                    ? 'scale-[1.02] bg-[#0B132B] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards Grid */}
        <div key={selectedCategory} className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job, idx) => (
            <article
              key={job.id}
              style={{ '--reveal-delay': `${idx * 80}ms` }}
              className="reveal group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1.5 hover:border-rose-300 hover:shadow-xl"
            >
              {/* Subtle top accent bar on hover */}
              <div
                className="pointer-events-none absolute inset-x-0 top-0 h-1 origin-left scale-x-0 bg-gradient-to-r from-rose-600 via-amber-400 to-rose-600 transition-transform duration-300 group-hover:scale-x-100"
                aria-hidden="true"
              />

              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    {job.category}
                  </span>
                  <span className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-600 transition-transform duration-300 group-hover:scale-105">
                    {job.jlpt}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-slate-900 transition-colors group-hover:text-rose-600">
                  {job.title}
                </h3>

                <div className="mt-3 space-y-1 text-sm">
                  <p className="font-extrabold text-emerald-700">{job.salary}</p>
                  <p className="text-slate-600">
                    {job.location} • <span className="font-medium text-slate-800">{job.workSetup}</span>
                  </p>
                  <p className="text-xs text-slate-500">{job.shift}</p>
                </div>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {job.perks.map((perk) => (
                    <span
                      key={perk}
                      className="rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-600"
                    >
                      {perk}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveJob(job)}
                  className="rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-bold text-slate-700 transition duration-200 hover:border-slate-400 hover:bg-slate-50 active:scale-95"
                >
                  Role Details
                </button>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group/btn flex-1 rounded-xl bg-[#0B132B] px-4 py-3 text-center text-xs font-extrabold text-white transition duration-200 hover:bg-rose-600 active:scale-95 sm:text-sm"
                >
                  Quick Apply
                  <span className="ml-1 inline-block transition-transform duration-200 group-hover/btn:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Auto-Adjusting Role Quick-Preview Modal */}
      {activeJob && (
        <div
          className="animate-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-md sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-job-title"
          onClick={() => setActiveJob(null)}
        >
          <div
            className="animate-modal-in flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Dark Editorial Header Banner */}
            <div className="relative shrink-0 overflow-hidden bg-gradient-to-br from-[#2A081D] via-[#0B132B] to-[#081A2E] px-6 py-5 text-white sm:px-8 sm:py-6">
              <div
                className="pointer-events-none -right-12 -top-12 absolute h-40 w-40 rounded-full bg-rose-500/20 blur-2xl"
                aria-hidden="true"
              />

              <div className="relative flex items-start justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-rose-600 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-white shadow-sm">
                      {activeJob.jlpt}
                    </span>
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[11px] font-bold text-slate-200">
                      {activeJob.category}
                    </span>
                  </div>

                  <h3 id="modal-job-title" className="mt-2.5 text-xl font-extrabold leading-snug text-white sm:text-2xl">
                    {activeJob.title}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveJob(null)}
                  className="rounded-full border border-white/15 bg-white/10 p-2 text-slate-300 transition hover:bg-white/20 hover:text-white active:scale-90"
                  aria-label="Close role details"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              {/* Auto-Fitting Metadata Strip */}
              <div className="relative mt-4 grid grid-cols-1 gap-3 rounded-2xl border border-white/10 bg-white/[0.05] p-3.5 sm:grid-cols-[auto_1fr_1fr] sm:gap-5">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Monthly Package</p>
                  <p className="mt-0.5 whitespace-nowrap text-sm font-extrabold text-emerald-300">{activeJob.salary}</p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Location &amp; Setup</p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-white">
                    {activeJob.location} • {activeJob.workSetup}
                  </p>
                </div>
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">Work Schedule</p>
                  <p className="mt-0.5 text-xs font-semibold leading-snug text-amber-200">{activeJob.shift}</p>
                </div>
              </div>
            </div>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto px-6 py-5 sm:px-8 sm:py-6">
              <div>
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Key Highlights &amp; Responsibilities
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeJob.highlights.map((point, i) => (
                    <li
                      key={point}
                      className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/80 p-3 text-sm leading-relaxed text-slate-700"
                    >
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-100 text-[11px] font-extrabold text-rose-600">
                        {i + 1}
                      </span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Perks & Allowances */}
              <div className="mt-5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Compensation &amp; Perks
                </p>
                <div className="mt-2.5 flex flex-wrap gap-2">
                  {activeJob.perks.map((perk) => (
                    <span
                      key={perk}
                      className="inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50/80 px-3 py-1 text-xs font-bold text-emerald-800"
                    >
                      <span>✓</span>
                      <span>{perk}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Primary CTA */}
              <div className="mt-6 border-t border-slate-100 pt-5">
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-shine group block w-full rounded-xl bg-gradient-to-r from-rose-600 to-red-600 py-3.5 text-center text-sm font-extrabold text-white shadow-lg shadow-rose-600/25 transition hover:-translate-y-0.5 hover:from-rose-500 hover:to-red-500 active:scale-98"
                >
                  Apply Now on Bilingual Job
                  <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}