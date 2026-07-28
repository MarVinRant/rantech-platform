import type { HomeCta, NarrativeCard } from "./types";

export const diagnosticContent: {
  eyebrow: string;
  title: string;
  description: string;
  items: NarrativeCard[];
  flow: { label: string; description: string }[];
  cta: HomeCta;
  bridge: string;
} = {
  eyebrow: "Diagnóstico inicial RanTech",
  title: "Antes de propor uma solução, é preciso enxergar o cenário com mais clareza.",
  description:
    "O diagnóstico inicial é uma conversa estratégica para identificar pontos de atenção, oportunidades e possíveis próximos passos da sua presença digital ou operação.",
  items: [
    {
      title: "O que analisamos",
      description:
        "Como sua empresa se apresenta, recebe contatos e organiza os caminhos mais importantes.",
      benefit: "Uma visão inicial do cenário atual."
    },
    {
      title: "O que você recebe",
      description:
        "Pontos positivos, oportunidades e uma orientação inicial sobre prioridades possíveis.",
      benefit: "Mais base para decidir."
    },
    {
      title: "Para quem faz sentido",
      description:
        "Para negócios que querem melhorar um ponto específico ou entender por onde começar.",
      benefit: "Sem precisar chegar com uma solução pronta."
    }
  ],
  flow: [
    { label: "Diagnóstico", description: "Entendemos o cenário e as prioridades." },
    {
      label: "Estratégia",
      description: "Organizamos possibilidades com mais critério."
    },
    {
      label: "Possível solução",
      description: "Definimos um próximo passo apenas se fizer sentido."
    }
  ],
  cta: {
    label: "Solicitar diagnóstico inicial",
    destination: "diagnostic",
    microcopy: "Sem obrigação de contratação."
  },
  bridge:
    "Ainda com dúvidas? As respostas abaixo ajudam a tornar o processo mais objetivo."
};
