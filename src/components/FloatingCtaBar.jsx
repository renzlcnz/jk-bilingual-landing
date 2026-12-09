import { useEffect, useState } from 'react';
import { REGISTER_URL } from '../constants/landingData';

export default function FloatingCtaBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 560);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-40 w-[94%] max-w-3xl -translate-x-1/2">
      <div className="flex items-center justify-between gap-4 rounded-2xl border border-slate-700/80 bg-[#0B132B]/95 px-4 py-3 text-white shadow-2xl backdrop-blur-xl sm:px-6">
        <div className="min-w-0">
          <p className="truncate text-xs font-extrabold text-white sm:text-sm">
            Ready to match with 700+ bilingual employers?
          </p>
          <p className="hidden text-xs text-slate-300 sm:block">
            100% Free Placement • Free Career Consultation
          </p>
        </div>

        <a
          href={REGISTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="shrink-0 rounded-xl bg-rose-600 px-4 py-2.5 text-xs font-extrabold text-white shadow-sm transition hover:bg-rose-500 sm:px-5 sm:text-sm"
        >
          Register Free →
        </a>
      </div>
    </div>
  );
}