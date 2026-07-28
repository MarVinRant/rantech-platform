import { useRef } from "react";
import { useHomeMotion } from "@/motion/useHomeMotion";
import { DiagnosticSection } from "./sections/DiagnosticSection";
import { FAQSection } from "./sections/FAQSection";
import { FinalCTASection } from "./sections/FinalCTASection";
import { HeroSection } from "./sections/HeroSection";
import { MethodSection } from "./sections/MethodSection";
import { PortfolioSection } from "./sections/PortfolioSection";
import { ProblemSection } from "./sections/ProblemSection";
import { ServicesSection } from "./sections/ServicesSection";
import { SocialProofSection } from "./sections/SocialProofSection";
import { TechnologiesSection } from "./sections/TechnologiesSection";

/** Ordered Home composition, progressively enhanced with low-cost motion. */
export function HomePage() {
  const scope = useRef<HTMLDivElement>(null);
  useHomeMotion(scope);

  return (
    <div ref={scope}>
      <HeroSection />
      <SocialProofSection />
      <ProblemSection />
      <MethodSection />
      <ServicesSection />
      <TechnologiesSection />
      <PortfolioSection />
      <DiagnosticSection />
      <FAQSection />
      <FinalCTASection />
    </div>
  );
}
