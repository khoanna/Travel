import HeroParallax from "@/components/scroll/HeroParallax";
import TrustStrip from "@/components/Home/TrustStrip";
import WhyTravelWithUs from "@/components/Home/WhyTravelWithUs";
import RouteMap from "@/components/scroll/RouteMap";
import HorizontalTours from "@/components/scroll/HorizontalTours";
import ExploreStyles from "@/components/Home/Explore";
import ExperiencesShowcase from "@/components/Home/Experiences";
import FeaturesSection from "@/components/Home/Feature";
import ConversionCTA from "@/components/Home/ConversionCTA";

export default function Home() {
  return (
    <>
      <HeroParallax />
      <TrustStrip />
      <FeaturesSection />
      <RouteMap />
      <HorizontalTours />
      <ExploreStyles />
      <ExperiencesShowcase />
      <WhyTravelWithUs />
      <ConversionCTA />
    </>
  );
}
