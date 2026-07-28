import type { NarrativeSectionContent } from "./types";

export const technologiesContent: NarrativeSectionContent = {
  eyebrow: "Capacidade técnica com propósito",
  title:
    "Tecnologia é meio. A escolha certa depende do que seu negócio precisa resolver.",
  description:
    "Em vez de empilhar ferramentas, organizamos a base técnica de acordo com a experiência, o processo e a evolução esperada.",
  items: [
    {
      title: "Experiências digitais",
      description:
        "Interfaces, sites e páginas que apresentam valor e orientam a próxima ação.",
      when: "Quando a presença precisa ser mais clara, confiável e fácil de usar.",
      benefit: "Melhora a compreensão e a jornada de quem chega.",
      badge: "Experiência",
      visualKind: "experience"
    },
    {
      title: "Automação",
      description:
        "Fluxos que conectam tarefas e reduzem etapas repetitivas da operação.",
      when: "Quando atendimento, follow-up ou rotinas precisam de mais consistência.",
      benefit: "Libera tempo para atividades que exigem atenção humana.",
      badge: "Processos",
      visualKind: "automation"
    },
    {
      title: "Inteligência Artificial",
      description:
        "Recursos aplicados com contexto para apoiar atendimento, organização ou suporte.",
      when: "Quando a equipe precisa de apoio para lidar com informações ou interações recorrentes.",
      benefit: "Amplia a capacidade de resposta com supervisão humana.",
      badge: "Apoio",
      visualKind: "ai"
    },
    {
      title: "Dados e integrações",
      description:
        "Conexões entre informações e ferramentas para evitar trabalho desconectado.",
      when: "Quando dados e etapas estão espalhados entre canais ou sistemas.",
      benefit: "Cria uma operação mais conectada e visível.",
      badge: "Conexão",
      visualKind: "data"
    },
    {
      title: "Infraestrutura",
      description: "Base técnica para publicar, manter e evoluir a presença digital.",
      when: "Quando confiabilidade, manutenção e crescimento precisam ser considerados desde o início.",
      benefit: "Sustenta melhorias sem reconstruir tudo a cada etapa.",
      badge: "Sustentação",
      visualKind: "infrastructure"
    }
  ],
  bridge: "A capacidade ganha sentido quando aparece em projetos e decisões concretas."
};
