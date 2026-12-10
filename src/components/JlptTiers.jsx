import { useState } from 'react';
import { JLPT_TIERS, REGISTER_URL } from '../constants/landingData';

export default function JlptTiers() {
  const [selectedLevel, setSelectedLevel] = useState('N3');
  const activeTier = JLPT_TIERS.find((t) => t.level === selectedLevel) || JLPT_TIERS[2];

  return (
    <section id="jlpt-tiers" className="border-y border-slate-200/80 bg-white py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="reveal mx-auto max-w-3xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-widest text-rose-600">
            JLPT N5 – N1 Career Tier Mapping
          </p>
          <h2 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Map Your Japanese Proficiency to Real Roles
          </h2>
          <p className="mt-4 text-base text-slate-600 sm:text-lg">
            Click any JLPT tier below to see matching job tracks, core expectations, and salary ranges across our partner companies.
          </p>
        </div>

        {/* Interactive Stepper Tabs */}
        <div className="reveal mx-auto mt-10 max-w-3xl" style={{ '--reveal-delay': '100ms' }}>
          <div
            className="grid grid-cols-5 gap-2 rounded-2xl border border-slate-200 bg-slate-100/80 p-1.5"
            role="tablist"
            aria-label="JLPT Proficiency Levels"
          >
            {JLPT_TIERS.map((tier) => {
              const isSelected = tier.level === selectedLevel;
              return (
                <button
                  key={tier.level}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedLevel(tier.level)}
                  className={`rounded-xl py-3 text-sm font-extrabold transition-all duration-200 active:scale-95 sm:text-base ${
                    isSelected
                      ? 'scale-[1.02] bg-rose-600 text-white shadow-md shadow-rose-600/20'
                      : 'text-slate-600 hover:bg-white/70 hover:text-slate-900'
                  }`}
                >
                  {tier.level}
                </button>
              );
            })}
          </div>

          {/* Visual Proficiency Scale Bar */}
          <div className="mt-4 px-2">
            <div className="flex justify-between text-[11px] font-semibold text-slate-400">
              <span>Foundation (N5)</span>
              <span>Business Fluency (N2–N1)</span>
            </div>
            <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-rose-700 transition-all duration-500 ease-out"
                style={{ width: `${activeTier.progress}%` }}
              />
            </div>
          </div>
        </div>

        {/* Tier Showcase Card (Smooth crossfade/slide on tier switch) */}
        <div
          key={activeTier.level}
          className="animate-panel-swap mt-8 rounded-3xl border border-slate-200 bg-[#FAF9F6] p-6 shadow-sm sm:p-10"
        >
          <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="flex flex-wrap items-center gap-3">
                <span className="rounded-xl bg-[#0B132B] px-4 py-1.5 text-sm font-extrabold text-white">
                  JLPT {activeTier.level}
                </span>
                <span className="font-jp text-sm font-bold text-rose-600">
                  {activeTier.japaneseTitle}
                </span>
              </div>

              <h3 className="mt-4 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {activeTier.roleFocus}
              </h3>

              <p className="mt-3 text-base leading-relaxed text-slate-600">
                {activeTier.summary}
              </p>

              <div className="mt-6 rounded-2xl border border-slate-200/80 bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                  Target Candidate Profile
                </p>
                <p className="mt-1 text-sm font-semibold text-slate-800">{activeTier.idealFor}</p>
              </div>
            </div>

            <div className="rounded-2xl border border-rose-200/80 bg-white p-6 shadow-sm transition duration-300 hover:shadow-md lg:col-span-5">
              <p className="text-xs font-extrabold uppercase tracking-wider text-rose-600">
                Typical Monthly Compensation
              </p>
              <p className="mt-1 text-2xl font-extrabold text-slate-900 sm:text-3xl">
                {activeTier.salaryRange}
              </p>

              <div className="mt-5 border-t border-slate-100 pt-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-slate-500">
                  In-Demand {activeTier.level} Roles
                </p>
                <ul className="mt-3 space-y-2.5">
                  {activeTier.sampleRoles.map((role) => (
                    <li key={role} className="flex items-start gap-2.5 text-sm font-medium text-slate-800">
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-rose-600" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-shine group mt-6 block w-full rounded-xl bg-rose-600 px-5 py-3.5 text-center text-sm font-extrabold text-white shadow-md shadow-rose-600/20 transition duration-200 hover:-translate-y-0.5 hover:bg-rose-700 active:scale-98"
              >
                Apply for JLPT {activeTier.level} Openings
                <span className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}