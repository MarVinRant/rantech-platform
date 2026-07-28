export { diagnosticContent } from "./diagnostic";
export { faqContent } from "./faq";
export { finalCtaContent } from "./final-cta";
export type { FinalCtaContent } from "./final-cta";
export { heroContent } from "./hero";
export type { HeroContent, HeroVisualItem } from "./hero";
export { methodContent } from "./method";
export { portfolioContent } from "./portfolio";
export type { PortfolioCase, PortfolioStatus } from "./portfolio";
export { problemsContent } from "./problems";
export { servicesContent } from "./services";
export { socialProofContent } from "./social-proof";
export { technologiesContent } from "./technologies";
export type { FaqItem, HomeCta, NarrativeCard, NarrativeSectionContent } from "./types";

export const homeSectionIds = {
  hero: "inicio",
  socialProof: "prova-social",
  problem: "problemas",
  method: "metodo",
  services: "servicos",
  technologies: "tecnologias",
  portfolio: "projetos",
  diagnostic: "diagnostico",
  faq: "faq",
  finalCta: "contato"
} as const;
export type HomeSectionId = (typeof homeSectionIds)[keyof typeof homeSectionIds];
