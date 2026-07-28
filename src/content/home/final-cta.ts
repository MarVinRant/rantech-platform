import type { HomeCta, NarrativeCard } from "./types";

export type FinalCtaContent = {
  eyebrow: string;
  title: string;
  description: string;
  reassurance: string;
  item: NarrativeCard;
  cta: HomeCta;
};

export const finalCtaContent: FinalCtaContent = {
  eyebrow: "Próximo passo",
  title:
    "Seu negócio não precisa resolver tudo de uma vez. Precisa começar pelo que faz diferença agora.",
  description:
    "Conte seu momento, sua prioridade e o que você gostaria de melhorar. A RanTech ajuda a transformar isso em um caminho mais claro.",
  reassurance:
    "Uma conversa inicial para entender possibilidades antes de qualquer proposta.",
  item: {
    title: "Clareza antes do compromisso",
    description:
      "O ponto de partida pode ser um diagnóstico ou uma conversa inicial, conforme sua necessidade.",
    badge: "Sem pressão"
  },
  cta: {
    label: "Falar sobre o meu cenário",
    destination: "contact",
    microcopy: "Diagnóstico ou conversa inicial, conforme sua necessidade."
  }
};
