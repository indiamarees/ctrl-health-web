import HeroSection from "@/components/home/HeroSection";
import TrustBand from "@/components/home/TrustBand";
import FounderProof from "@/components/home/FounderProof";
import IngredientBowl from "@/components/home/IngredientBowl";

export default function HomePage() {
  return (
    <div className="flex flex-col w-full">
      <HeroSection />
      <TrustBand />
      <IngredientBowl />
      <FounderProof />
    </div>
  );
}
