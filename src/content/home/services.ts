import type { NarrativeSectionContent } from "./types";

export const servicesContent: NarrativeSectionContent = {
  eyebrow: "Soluções por necessidade",
  title: "Comece pelo que resolve agora. Evolua quando fizer sentido.",
  description:
    "A RanTech conecta cada entrega a uma necessidade prática do negócio — e não a uma lista de tecnologias.",
  items: [
    {
      title: "Landing Pages",
      description:
        "Páginas focadas em campanhas, ofertas e caminhos mais diretos para o contato.",
      when: "Quando uma campanha, serviço ou oferta precisa de uma ação clara.",
      benefit: "Mais clareza para converter interesse em oportunidade.",
      badge: "Campanhas",
      visualKind: "landing",
      cta: { label: "Explorar Landing Pages", destination: "diagnostic" }
    },
    {
      title: "Sites Institucionais",
      description:
        "Uma presença digital organizada para apresentar a empresa, os serviços e os canais de contato.",
      when: "Quando o negócio precisa transmitir credibilidade e explicar bem o que faz.",
      benefit: "Uma base confiável para ser encontrado e compreendido.",
      badge: "Credibilidade",
      visualKind: "site",
      cta: { label: "Explorar Sites", destination: "diagnostic" }
    },
    {
      title: "Automações",
      description:
        "Fluxos que reduzem tarefas repetitivas e conectam etapas de atendimento ou operação.",
      when: "Quando processos manuais consomem tempo ou perdem consistência.",
      benefit: "Mais organização com menos trabalho manual.",
      badge: "Eficiência",
      visualKind: "automation",
      cta: { label: "Explorar automações", destination: "diagnostic" }
    },
    {
      title: "Agentes de IA",
      description:
        "Recursos de apoio para atendimento inicial, organização e respostas recorrentes com contexto.",
      when: "Quando há volume, repetição ou necessidade de apoiar a equipe sem afastar a supervisão humana.",
      benefit: "Apoio operacional para responder e evoluir melhor.",
      badge: "Atendimento",
      visualKind: "ai",
      cta: { label: "Explorar IA aplicada", destination: "diagnostic" }
    }
  ],
  cta: {
    label: "Encontrar o melhor ponto de partida",
    destination: "diagnostic",
    microcopy: "A recomendação depende do seu momento e objetivo."
  },
  bridge: "Por trás de cada solução, a tecnologia precisa ter uma função compreensível."
};
