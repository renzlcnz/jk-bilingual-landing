import { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import WhyJoin from './components/WhyJoin';
import JlptTiers from './components/JlptTiers';
import FeaturedJobs from './components/FeaturedJobs';
import HowToGetStarted from './components/HowToGetStarted';
import Testimonials from './components/Testimonials';
import FinalCta from './components/FinalCta';
import Footer from './components/Footer';

export default function App() {
  useEffect(() => {
    const observeTargets = () => {
      const elements = document.querySelectorAll('.reveal:not(.is-visible)');
      if (!('IntersectionObserver' in window)) {
        elements.forEach((el) => el.classList.add('is-visible'));
        return null;
      }

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      elements.forEach((el) => observer.observe(el));
      return observer;
    };

    let observer = observeTargets();

    const mutationObserver = new MutationObserver(() => {
      if (observer) observer.disconnect();
      observer = observeTargets();
    });

    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      if (observer) observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[#0B132B]">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <WhyJoin />
        <JlptTiers />
        <FeaturedJobs />
        <HowToGetStarted />
        <Testimonials />
        <FinalCta />
      </main>
      <Footer />
    </div>
  );
}