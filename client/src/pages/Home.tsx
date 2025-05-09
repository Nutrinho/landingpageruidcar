import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturesSection from "@/components/FeaturesSection";
import RoiCalculator from "@/components/RoiCalculator";
import MarketPricing from "@/components/MarketPricing";
import SuccessCases from "@/components/SuccessCases";
import TechnicalSpecs from "@/components/TechnicalSpecs";
import MediaSection from "@/components/MediaSection";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import InfluencersSection from "@/components/InfluencersSection";
import PatentedProduct from "@/components/PatentedProduct";
import TestimonialsGallery from "@/components/TestimonialsGallery";
import CustomizationGallery from "@/components/CustomizationGallery";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar />
      <main className="flex-grow pt-16">
        <HeroSection />
        <FeaturesSection />
        <PatentedProduct />
        <RoiCalculator />
        <MarketPricing />
        <TechnicalSpecs />
        <CustomizationGallery />
        <InfluencersSection />
        <TestimonialsGallery />
        <SuccessCases />
        <MediaSection />
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}
