import type { HomeCta } from "./types";

export type PortfolioStatus = "Publicado" | "Em desenvolvimento" | "Em breve";
export type PortfolioCase = {
  id: string;
  category: string;
  name: string;
  context: string;
  challenge: string;
  solution: string;
  technologies: string[];
  status: PortfolioStatus;
  cta: HomeCta;
  isPlaceholder: boolean;
};

export const portfolioContent: {
  eyebrow: string;
  title: string;
  description: string;
  labels: {
    context: string;
    challenge: string;
    solution: string;
    technologies: string;
  };
  cases: PortfolioCase[];
  cta: HomeCta;
  bridge: string;
} = {
  eyebrow: "Projetos e aprendizados",
  title:
    "Um bom case mostra o contexto, a decisão e a entrega — não apenas uma tela bonita.",
  description:
    "A biblioteca de cases da RanTech está em construção. Cada projeto publicado mostrará o problema, a solução aplicada e o que foi entregue, com a transparência necessária para avaliar o trabalho.",
  labels: {
    context: "Contexto",
    challenge: "Desafio",
    solution: "Solução aplicada",
    technologies: "Tecnologias"
  },
  cases: [
    {
      id: "case-01",
      category: "Próximo case público",
      name: "Case em preparação",
      context:
        "Este espaço será preenchido quando um projeto real puder ser apresentado com autorização e contexto.",
      challenge:
        "O desafio será descrito a partir da necessidade real do negócio, sem simplificações ou métricas artificiais.",
      solution:
        "A solução mostrará as decisões de experiência, processo ou tecnologia tomadas para aquele cenário.",
      technologies: ["Definidas conforme a necessidade do projeto"],
      status: "Em breve",
      cta: { label: "Case em preparação", destination: "portfolio" },
      isPlaceholder: true
    },
    {
      id: "case-02",
      category: "Próximo case público",
      name: "Case em preparação",
      context:
        "Este espaço está reservado para uma futura entrega da RanTech que possa ser documentada com clareza.",
      challenge:
        "O contexto e o desafio serão publicados somente quando representarem fielmente a situação do projeto.",
      solution:
        "A entrega, o aprendizado e os próximos passos serão apresentados de forma verificável.",
      technologies: ["Definidas conforme a necessidade do projeto"],
      status: "Em breve",
      cta: { label: "Case em preparação", destination: "portfolio" },
      isPlaceholder: true
    }
  ],
  cta: {
    label: "Acompanhar os próximos projetos",
    destination: "portfolio",
    microcopy: "Os primeiros estudos serão publicados com contexto e transparência."
  },
  bridge:
    "Se o seu cenário ainda não está em um case, o diagnóstico ajuda a começar pela conversa certa."
};
