import Navbar from '../components/Navbar';
import HeroSection from '../components/HeroSection';
import AboutSection from '../components/AboutSection';
import AwarenessSection from '../components/AwarenessSection';
import Footer from '../components/Footer';
import FloatingButtons from '../components/FloatingButtons';

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#0A2140]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <AwarenessSection />
      <Footer />
      <FloatingButtons />
    </div>
  );
}
