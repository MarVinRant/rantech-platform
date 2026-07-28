import type { HomeCta } from "./types";

export type HeroVisualItem = {
  label: string;
  description: string;
  kind: "presence" | "processes" | "automation" | "intelligence";
};

export type HeroContent = {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  trust: string;
  primaryCta: HomeCta;
  secondaryCta: HomeCta;
  indicators: string[];
  visual: {
    eyebrow: string;
    title: string;
    description: string;
    items: HeroVisualItem[];
  };
};

export const heroContent: HeroContent = {
  badge: "Tecnologia aplicada ao seu negócio",
  title: "Presença digital que inspira confiança e abre novas oportunidades.",
  highlight: "inspira confiança",
  description:
    "A RanTech une estratégia, design e tecnologia para ajudar negócios a se apresentarem melhor, atenderem com mais organização e crescerem com clareza — sem tratar seu projeto como apenas mais um site.",
  trust: "Diagnóstico antes da proposta. Escopo antes da promessa.",
  primaryCta: {
    label: "Solicitar diagnóstico inicial",
    destination: "diagnostic",
    microcopy: "Conversa sem obrigação de contratação."
  },
  secondaryCta: { label: "Conhecer as soluções", destination: "services" },
  indicators: ["Presença digital", "Processos mais claros", "Tecnologia com propósito"],
  visual: {
    eyebrow: "Sistema RanTech",
    title: "Tecnologia organizada para o próximo passo.",
    description: "Uma visão conceitual de como estratégia e execução se conectam.",
    items: [
      {
        label: "Presença digital",
        description: "Clareza para apresentar valor",
        kind: "presence"
      },
      { label: "Processos", description: "Fluxos mais organizados", kind: "processes" },
      {
        label: "Automação",
        description: "Menos tarefas repetitivas",
        kind: "automation"
      },
      {
        label: "Inteligência",
        description: "Apoio para atender e evoluir",
        kind: "intelligence"
      }
    ]
  }
};
