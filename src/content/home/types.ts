export type HomeCta = {
  label: string;
  destination: "diagnostic" | "services" | "portfolio" | "contact";
  microcopy?: string;
};
export type NarrativeVisualKind =
  "landing" | "site" | "automation" | "ai" | "experience" | "data" | "infrastructure";
export type NarrativeCard = {
  title: string;
  description: string;
  benefit?: string;
  impact?: string;
  opportunity?: string;
  when?: string;
  badge?: string;
  visualKind?: NarrativeVisualKind;
  cta?: HomeCta;
};
export type NarrativeSectionContent = {
  eyebrow?: string;
  title: string;
  description: string;
  items: NarrativeCard[];
  cta?: HomeCta;
  bridge?: string;
};
export type FaqItem = { question: string; answer: string };
