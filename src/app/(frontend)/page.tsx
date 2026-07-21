import { HeroSection } from "@/components/home/HeroSection";
import { BusinessOverview } from "@/components/home/BusinessOverview";
import { AdvantagesSection } from "@/components/home/AdvantagesSection";
import { CoreAdvantages } from "@/components/home/CoreAdvantages";
import { ServiceArea } from "@/components/home/ServiceArea";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQSection } from "@/components/home/FAQSection";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <BusinessOverview />
      <AdvantagesSection />
      <CoreAdvantages />
      <ServiceArea />
      <TestimonialsSection />
      <FAQSection />
    </>
  );
}
