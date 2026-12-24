import BrandsOverview from "@/components/BrandsOverview";
import CateringSection from "@/components/CateringSection";
import DailyMenuSection from "@/components/DailyMenuSection";
import DearMuttonLoversSection from "@/components/DearMuttonLoversSection";
import HealthySaladsSection from "@/components/HealthySaladsSection";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import VisitFooter from "@/components/VisitFooter";
import { Motion } from "@/components/textures/BananaMotifs";

export default function Page() {
  return (
    <Motion>
      <Navbar />
      <main><Hero /><BrandsOverview /><DailyMenuSection /><HealthySaladsSection /><DearMuttonLoversSection /><CateringSection /></main>
      <VisitFooter />
    </Motion>
  );
}
