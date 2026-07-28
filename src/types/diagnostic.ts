import type { ServiceType } from "@/types/service";

export type DiagnosticRecommendation = {
  primaryService: ServiceType;
  rationale: string;
  nextStep: string;
};
