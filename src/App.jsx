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