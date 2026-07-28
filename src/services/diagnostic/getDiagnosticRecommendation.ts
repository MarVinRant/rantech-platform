import type { DiagnosticRecommendation } from "@/types/diagnostic";

export function getDiagnosticRecommendation(): DiagnosticRecommendation {
  return {
    primaryService: "institutional-site",
    rationale: "Diagnostico ainda nao implementado. Sprint 5 definira as regras.",
    nextStep: "Solicitar diagnostico gratuito"
  };
}
