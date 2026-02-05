import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import DomainsSection from "@/components/DomainsSection";
import BeginnerSection from "@/components/BeginnerSection";
import WhyWorkSection from "@/components/WhyWorkSection";
import CTASection from "@/components/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <DomainsSection />
      <BeginnerSection />
      <AboutSection />
      <WhyWorkSection />
      <CTASection />
      <Footer />
    </div>
  );
};

export default Index;
