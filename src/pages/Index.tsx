import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import TrendingSection from "@/components/TrendingSection";
import TrendingAuctions from "@/components/TrendingAuctions";
import CTABanner from "@/components/CTABanner";
import PartnersBar from "@/components/PartnersBar";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />
      <PartnersBar />
      <TrendingSection />
      <TrendingAuctions />
      <CTABanner />
      <Footer />
    </div>
  );
};

export default Index;
