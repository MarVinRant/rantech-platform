export const diagnosticQuestionIds = [
  "segment",
  "objective",
  "discovery",
  "presence",
  "contact",
  "time_drains",
  "moment"
] as const;

export type DiagnosticQuestionId = (typeof diagnosticQuestionIds)[number];
export type DiagnosticAnswers = Record<DiagnosticQuestionId, string[]>;
export type DiagnosticPillar =
  "presence" | "trust" | "acquisition" | "communication" | "journey" | "efficiency";
export type DiagnosticBand =
  "initial" | "developing" | "growth" | "advanced" | "scale-ready";
export type RecommendationType =
  "landing-page" | "institutional-site" | "automation" | "ai-agent";

export type DiagnosticRecommendation = {
  type: RecommendationType;
  title: string;
  justification: string;
  benefit: string;
  score: number;
};

export type DiagnosticResult = {
  overallScore: number;
  band: DiagnosticBand;
  pillarScores: Record<DiagnosticPillar, number>;
  strengths: DiagnosticPillar[];
  opportunities: DiagnosticPillar[];
  recommendations: DiagnosticRecommendation[];
  scoringVersion: string;
  rulesVersion: string;
};

export type DiagnosticLead = {
  name: string;
  company: string;
  email?: string;
  phone: string;
  consent: boolean;
  website?: string;
};
