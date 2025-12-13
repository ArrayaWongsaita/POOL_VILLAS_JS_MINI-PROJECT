import HeroSection from "@/fetures/home/components/sections/HeroSection";
import OurPortfolioSection from "@/fetures/home/components/sections/OurPortfolioSection";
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
