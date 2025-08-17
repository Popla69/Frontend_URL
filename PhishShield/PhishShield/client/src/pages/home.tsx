import { BackgroundAnimations } from "@/components/background-animations";
import { Header } from "@/components/header";
import { HeroSection } from "@/components/hero-section";
import { StatsSection } from "@/components/stats-section";
import { FeaturesSection } from "@/components/features-section";
import { Footer } from "@/components/footer";

export default function Home() {
  return (
    <>
      <BackgroundAnimations />
      <div className="content-wrapper">
        <Header />
        <HeroSection />
        <StatsSection />
        <FeaturesSection />
        <Footer />
      </div>
    </>
  );
}
