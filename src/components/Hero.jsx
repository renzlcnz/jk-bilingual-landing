import { useState } from 'react';
import { HERO_METRICS, REGISTER_URL, SALARY_SIMULATOR } from '../constants/landingData';

const LEVELS = ['N5', 'N4', 'N3', 'N2', 'N1'];
const SETUPS = [
  { id: 'hybrid', label: 'Hybrid', bonus: 0 },
  { id: 'wfh', label: 'Remote / WFH', bonus: 5000 },
  { id: 'onsite', label: 'BGC / Makati Onsite', bonus: 3000 },
];

export default function Hero() {
  const [level, setLevel] = useState('N3');
  const [setup, setSetup] = useState('hybrid');

  const base = SALARY_SIMULATOR[level];
  const setupBonus = SETUPS.find((s) => s.id === setup)?.bonus || 0;
  const minPay = (base.baseMin + setupBonus).toLocaleString();
  const maxPay = (base.baseMax + setupBonus).toLocaleString();

  return (
    <section className="relative -mt-20 overflow-hidden bg-gradient-to-br from-[#2A081D] via-[#080B14] to-[#061826] pt-28 text-white sm:pt-32">
      {/* Left Edge Warm/Crimson Glow (Matches Reference Mood) */}
      <div
        className="pointer-events-none -left-24 top-12 absolute h-[28rem] w-[28rem] rounded-full bg-rose-600/25 blur-3xl"
        aria-hidden="true"
      />
      {/* Subtle Bottom-Right Teal/Indigo Glow */}
      <div
        className="pointer-events-none bottom-0 right-0 absolute h-[24rem] w-[24rem] rounded-full bg-cyan-500/10 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Bold Editorial Headline + Pill & Outlined CTAs */}
          <div className="lg:col-span-7">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-rose-400">
              J-K NETWORK SERVICES • BILINGUAL JOB PORTAL
            </p>

            <h1 className="mt-4 text-4xl font-black uppercase leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Live Your Career{' '}
              <span className="block bg-gradient-to-r from-rose-400 via-amber-300 to-rose-400 bg-clip-text text-transparent">
                In Bilingual Mode
              </span>
            </h1>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
              Connect directly with 700+ multinational employers across Metro Manila, Cebu, and remote setups with{' '}
              <strong className="font-semibold text-white">zero placement fees</strong>, free career coaching, and fast-track hiring matched to your JLPT level.
            </p>

            {/* Primary Pill CTA + Outlined Secondary CTA */}
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center rounded-full bg-gradient-to-r from-rose-600 to-red-600 px-7 py-3.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg shadow-rose-600/30 transition hover:-translate-y-0.5 hover:from-rose-500 hover:to-red-500 sm:text-sm"
              >
                Register Free →
              </a>

              <a
                href="#featured-jobs"
                className="inline-flex items-center justify-center rounded-full border border-white/30 bg-white/[0.03] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-white transition hover:border-white hover:bg-white/10 sm:text-sm"
              >
                Explore Roles
              </a>
            </div>

            {/* Trust Metrics */}
            <div className="mt-12 grid grid-cols-1 gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 backdrop-blur-sm">
                  <p className="text-2xl font-extrabold text-white">{metric.value}</p>
                  <p className="mt-1 text-xs font-medium text-slate-300">{metric.label}</p>
                  <p className="font-jp mt-0.5 text-[11px] text-rose-300/80">{metric.sub}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive JLPT Salary & Work Setup Preview Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-[#0D111D]/85 p-6 shadow-2xl backdrop-blur-xl sm:p-8">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-rose-400">
                    Salary &amp; Role Preview
                  </span>
                  <h2 className="mt-0.5 text-lg font-extrabold text-white">
                    Check Your Bilingual Range
                  </h2>
                </div>
                <span className="rounded-full bg-rose-500/15 px-3 py-1 text-xs font-bold text-rose-300">
                  Hiring Now
                </span>
              </div>

              {/* JLPT Level Selector */}
              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  JLPT Proficiency Level
                </label>
                <div className="mt-2.5 grid grid-cols-5 gap-2">
                  {LEVELS.map((item) => (
                    <button
                      key={item}
                      type="button"
                      onClick={() => setLevel(item)}
                      className={`rounded-xl py-2.5 text-xs font-extrabold transition sm:text-sm ${
                        level === item
                          ? 'bg-gradient-to-r from-rose-600 to-red-600 text-white shadow-md shadow-rose-600/30'
                          : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {item}
                    </button>
                  ))}
                </div>
              </div>

              {/* Work Setup Selector */}
              <div className="mt-5">
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-400">
                  Work Setup
                </label>
                <div className="mt-2.5 grid grid-cols-3 gap-2">
                  {SETUPS.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSetup(item.id)}
                      className={`rounded-xl px-2 py-2.5 text-xs font-bold transition ${
                        setup === item.id
                          ? 'bg-white text-slate-950'
                          : 'border border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Calculated Monthly Range */}
              <div className="mt-6 rounded-2xl border border-rose-500/25 bg-gradient-to-r from-rose-950/50 to-slate-900/80 p-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-rose-300">
                  Estimated Monthly Salary ({level})
                </p>
                <p className="mt-1 text-2xl font-extrabold text-white sm:text-3xl">
                  ₱{minPay} – ₱{maxPay}
                </p>
                <p className="mt-1.5 text-xs text-slate-300">
                  Focus: <span className="font-semibold text-amber-300">{base.track}</span>
                </p>
              </div>

              <a
                href={REGISTER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 block w-full rounded-full bg-white py-3.5 text-center text-xs font-extrabold uppercase tracking-wider text-slate-950 shadow-lg transition hover:bg-rose-50"
              >
                Register Free on Bilingual Job →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}