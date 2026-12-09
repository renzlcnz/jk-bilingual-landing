import { useState } from 'react';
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

  return (
    <section id="featured-jobs" className="bg-washi-grid bg-[#FAF9F6] py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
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
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedCategory === category
                    ? 'bg-[#0B132B] text-white shadow-sm'
                    : 'border border-slate-200 bg-white text-slate-700 hover:border-rose-300 hover:text-rose-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Job Cards Grid */}
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredJobs.map((job) => (
            <article
              key={job.id}
              className="group flex flex-col justify-between rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-rose-300 hover:shadow-xl"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-lg bg-slate-100 px-3 py-1 text-xs font-bold text-slate-700">
                    {job.category}
                  </span>
                  <span className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-600">
                    {job.jlpt}
                  </span>
                </div>

                <h3 className="mt-4 text-lg font-extrabold text-slate-900 group-hover:text-rose-600 transition">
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
                  className="rounded-xl border border-slate-200 px-3.5 py-3 text-xs font-bold text-slate-700 transition hover:border-slate-400 hover:bg-slate-50"
                >
                  Role Details
                </button>
                <a
                  href={REGISTER_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 rounded-xl bg-[#0B132B] px-4 py-3 text-center text-xs font-extrabold text-white transition hover:bg-rose-600 sm:text-sm"
                >
                  Quick Apply →
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Role Quick-Preview Modal */}
      {activeJob && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-job-title"
          onClick={() => setActiveJob(null)}
        >
          <div
            className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="rounded-lg bg-rose-50 px-3 py-1 text-xs font-extrabold text-rose-600">
                  {activeJob.jlpt} • {activeJob.workSetup}
                </span>
                <h3 id="modal-job-title" className="mt-3 text-xl font-extrabold text-slate-900">
                  {activeJob.title}
                </h3>
                <p className="mt-1 text-sm font-bold text-emerald-700">{activeJob.salary}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                className="rounded-xl p-2 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close role details"
              >
                ✕
              </button>
            </div>

            <div className="mt-5 border-t border-slate-100 pt-4">
              <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                Key Highlights &amp; Responsibilities
              </p>
              <ul className="mt-3 space-y-2.5 text-sm text-slate-700">
                {activeJob.highlights.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-rose-600" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 rounded-xl bg-rose-600 py-3.5 text-center text-sm font-extrabold text-white shadow-md hover:bg-rose-700"
              >
                Apply Now on Bilingual Job →
              </a>
              <button
                type="button"
                onClick={() => setActiveJob(null)}
                className="rounded-xl border border-slate-200 px-5 py-3.5 text-sm font-bold text-slate-700 hover:bg-slate-50"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}