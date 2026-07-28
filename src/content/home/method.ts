import type { NarrativeSectionContent } from "./types";

export const methodContent: NarrativeSectionContent = {
  eyebrow: "Método RanTech",
  title: "Um caminho simples para decidir, construir e evoluir com mais segurança.",
  description:
    "O processo organiza as conversas importantes antes de transformar uma necessidade em entrega. Assim, cada decisão tem contexto, objetivo e espaço para evoluir.",
  items: [
    {
      title: "Diagnóstico",
      description:
        "Entendemos presença, atendimento, prioridades e pontos de oportunidade antes de recomendar qualquer caminho.",
      benefit: "Gera clareza sobre o que merece atenção primeiro.",
      badge: "01 · Entender"
    },
    {
      title: "Estratégia",
      description:
        "Definimos o que vale construir, por que isso importa e como a solução conversa com o objetivo do negócio.",
      benefit: "Gera um escopo conectado à necessidade real.",
      badge: "02 · Priorizar"
    },
    {
      title: "Construção",
      description:
        "Transformamos a direção escolhida em uma solução organizada, responsiva e preparada para uso no dia a dia.",
      benefit: "Gera uma entrega pensada para funcionar de verdade.",
      badge: "03 · Criar"
    },
    {
      title: "Entrega e evolução",
      description:
        "Apresentamos o que foi construído, alinhamos os próximos cuidados e identificamos possibilidades de melhoria.",
      benefit: "Gera uma base para continuar evoluindo.",
      badge: "04 · Acompanhar"
    }
  ],
  cta: {
    label: "Começar pelo diagnóstico",
    destination: "diagnostic",
    microcopy:
      "Uma conversa para organizar possibilidades antes de definir uma solução."
  },
  bridge: "Com a direção definida, cada solução passa a ter um papel claro."
};
