import { diagnosticQuestions } from "./questions.ts";
import type {
  DiagnosticAnswers,
  DiagnosticBand,
  DiagnosticPillar,
  DiagnosticRecommendation,
  DiagnosticResult,
  RecommendationType
} from "./types.ts";

export const SCORING_VERSION = "1.0.0";
export const RULES_VERSION = "1.0.0";

export const pillarLabels: Record<DiagnosticPillar, string> = {
  presence: "Presença digital",
  trust: "Confiança",
  acquisition: "Aquisição",
  communication: "Comunicação",
  journey: "Jornada comercial",
  efficiency: "Eficiência"
};

export const bandLabels: Record<DiagnosticBand, string> = {
  initial: "Estágio inicial",
  developing: "Em desenvolvimento",
  growth: "Em crescimento",
  advanced: "Estágio avançado",
  "scale-ready": "Pronto para escalar"
};

const pillars: DiagnosticPillar[] = [
  "presence",
  "trust",
  "acquisition",
  "communication",
  "journey",
  "efficiency"
];
const weights: Record<DiagnosticPillar, number> = {
  presence: 0.2,
  trust: 0.2,
  acquisition: 0.2,
  communication: 0.15,
  journey: 0.1,
  efficiency: 0.15
};

const clamp = (value: number) => Math.max(0, Math.min(100, Math.round(value)));
const bandFor = (score: number): DiagnosticBand =>
  score < 25
    ? "initial"
    : score < 50
      ? "developing"
      : score < 70
        ? "growth"
        : score < 85
          ? "advanced"
          : "scale-ready";

const recommendationCopy: Record<
  RecommendationType,
  Omit<DiagnosticRecommendation, "score">
> = {
  "landing-page": {
    type: "landing-page",
    title: "Landing page orientada a conversão",
    justification:
      "Sua prioridade pede uma oferta clara e um caminho curto entre descoberta e contato.",
    benefit: "Transformar interesse em conversas comerciais mais qualificadas."
  },
  "institutional-site": {
    type: "institutional-site",
    title: "Site institucional estratégico",
    justification:
      "Presença e confiança precisam trabalhar juntas para sustentar sua reputação digital.",
    benefit:
      "Apresentar a empresa com clareza e reduzir dúvidas antes do primeiro contato."
  },
  automation: {
    type: "automation",
    title: "Automação de atendimento e processos",
    justification:
      "Atividades manuais estão consumindo tempo e criando atrito na jornada comercial.",
    benefit: "Ganhar velocidade, consistência e visibilidade sem aumentar a sobrecarga."
  },
  "ai-agent": {
    type: "ai-agent",
    title: "Agente de IA para atendimento",
    justification:
      "Perguntas repetidas e uma operação em crescimento indicam espaço para atendimento assistido.",
    benefit:
      "Responder demandas recorrentes com agilidade e encaminhar casos prioritários."
  }
};

export function emptyDiagnosticAnswers(): DiagnosticAnswers {
  return {
    segment: [],
    objective: [],
    discovery: [],
    presence: [],
    contact: [],
    time_drains: [],
    moment: []
  };
}

export function calculateDiagnostic(answers: DiagnosticAnswers): DiagnosticResult {
  const totals = Object.fromEntries(
    pillars.map((pillar) => [pillar, [] as number[]])
  ) as Record<DiagnosticPillar, number[]>;

  for (const question of diagnosticQuestions) {
    const selected = question.options.filter((option) =>
      answers[question.id]?.includes(option.value)
    );
    for (const pillar of pillars) {
      const values = selected
        .map((option) => option.impacts[pillar])
        .filter((value): value is number => value !== undefined);
      if (values.length)
        totals[pillar].push(
          values.reduce((sum, value) => sum + value, 0) / values.length
        );
    }
  }

  const pillarScores = Object.fromEntries(
    pillars.map((pillar) => {
      const values = totals[pillar];
      const average = values.length
        ? values.reduce((sum, value) => sum + value, 0) / values.length
        : 0;
      return [pillar, clamp(((average + 3) / 6) * 100)];
    })
  ) as Record<DiagnosticPillar, number>;

  const overallScore = clamp(
    pillars.reduce((sum, pillar) => sum + pillarScores[pillar] * weights[pillar], 0)
  );
  const ordered = [...pillars].sort((a, b) => pillarScores[b] - pillarScores[a]);
  const recommendationScores: Record<RecommendationType, number> = {
    "landing-page": clamp(
      (100 - pillarScores.acquisition) * 0.6 + (100 - pillarScores.presence) * 0.4
    ),
    "institutional-site": clamp(
      (100 - pillarScores.trust) * 0.55 + (100 - pillarScores.presence) * 0.45
    ),
    automation: clamp(
      (100 - pillarScores.efficiency) * 0.5 +
        (100 - pillarScores.communication) * 0.3 +
        (100 - pillarScores.journey) * 0.2
    ),
    "ai-agent": answers.contact.includes("repeated")
      ? clamp(
          (100 - pillarScores.efficiency) * 0.6 +
            (100 - pillarScores.communication) * 0.4
        )
      : 0
  };
  const recommendations = (Object.keys(recommendationScores) as RecommendationType[])
    .filter((type) => recommendationScores[type] > 0)
    .sort((a, b) => recommendationScores[b] - recommendationScores[a])
    .slice(0, 3)
    .map((type) => ({
      ...recommendationCopy[type],
      score: recommendationScores[type]
    }));

  return {
    overallScore,
    band: bandFor(overallScore),
    pillarScores,
    strengths: ordered.filter((pillar) => pillarScores[pillar] >= 60).slice(0, 2),
    opportunities: [...ordered]
      .reverse()
      .filter((pillar) => pillarScores[pillar] < 70)
      .slice(0, 3),
    recommendations,
    scoringVersion: SCORING_VERSION,
    rulesVersion: RULES_VERSION
  };
}
