import { HeroSection } from "@/components/landing/01_Hero";
import { ImpactMetricsSection } from "@/components/landing/02_ImpactMetrics";
import { AboutFounderSection } from "@/components/landing/03_AboutFounder";
import { FeaturedProgramsSection } from "@/components/landing/04_FeaturedPrograms";
import { ImpactCalculatorSection } from "@/components/landing/05_ImpactCalculator";
import { PublicationsPreviewSection } from "@/components/landing/06_PublicationsPreview";
import { FaqAndGetInvolvedSection } from "@/components/landing/07_FaqAndGetInvolved";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ImpactMetricsSection />
      <AboutFounderSection />
      <FeaturedProgramsSection />
      <ImpactCalculatorSection />
      <PublicationsPreviewSection />
      <FaqAndGetInvolvedSection />
    </>
  );
}
