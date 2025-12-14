import HeroSection from "@/features/home/components/sections/HeroSection";
import OurPortfolioSection from "@/features/home/components/sections/OurPortfolioSection";
import Footer from "@/shared/components/layouts/footer/Footer";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <OurPortfolioSection />
      <Footer />
    </div>
  );
}
