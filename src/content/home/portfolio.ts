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
  cta: {
    label: string;
    href: string;
  };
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
    "Conheça projetos próprios e soluções digitais desenvolvidas para transformar necessidades reais em experiências claras, úteis e prontas para evoluir.",
  labels: {
    context: "Contexto",
    challenge: "Desafio",
    solution: "Solução aplicada",
    technologies: "Tecnologias"
  },
  cases: [
    {
      id: "content-studio",
      category: "Ferramenta interna RanTech",
      name: "RanTech Content Studio",
      context:
        "A produção de posts, carrosséis e stories precisava ganhar velocidade sem perder a consistência da identidade RanTech.",
      challenge:
        "Transformar regras de marca e templates editoriais em um fluxo visual reutilizável, sem depender de um processo manual diferente a cada publicação.",
      solution:
        "Aplicação local-first com biblioteca de projetos, dez famílias de templates, temas de marca e exportação de peças em PNG ou ZIP.",
      technologies: ["React 19", "TypeScript", "Vite", "IndexedDB"],
      status: "Publicado",
      cta: {
        label: "Conhecer ferramenta",
        href: "https://rantech-content-studio.vercel.app/"
      },
      isPlaceholder: false
    },
    {
      id: "atelie-rantigueri",
      category: "Site institucional e comercial",
      name: "Ateliê Rantigueri",
      context:
        "Um negócio artesanal precisava apresentar seu cuidado, suas possibilidades de personalização e o valor afetivo de cada entrega.",
      challenge:
        "Traduzir uma produção feita à mão em uma experiência digital acolhedora, organizada e preparada para receber pedidos de orçamento.",
      solution:
        "Landing page responsiva com narrativa de marca, apresentação das soluções, bastidores do processo e caminhos diretos para orçamento.",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      status: "Publicado",
      cta: {
        label: "Visitar projeto",
        href: "https://atelie-rantigueri.vercel.app/"
      },
      isPlaceholder: false
    },
    {
      id: "barbearia-jc",
      category: "Presença digital local",
      name: "Barbearia JC",
      context:
        "A barbearia precisava fortalecer sua presença digital e facilitar a descoberta dos serviços por novos clientes da região.",
      challenge:
        "Levar elementos da identidade já usada nas redes sociais para uma experiência profissional, responsiva e simples de navegar.",
      solution:
        "Site com serviços, galeria, equipe, planos de assinatura e contato rápido pelo WhatsApp, organizado para apoiar confiança e conversão.",
      technologies: ["React", "Vite", "JavaScript", "Vercel"],
      status: "Publicado",
      cta: {
        label: "Visitar projeto",
        href: "https://barbearia-jc-2.vercel.app/"
      },
      isPlaceholder: false
    },
    {
      id: "portfolio-interativo",
      category: "Experiência de marca pessoal",
      name: "Portfólio interativo",
      context:
        "O portfólio precisava ir além de um currículo digital e demonstrar, na própria navegação, domínio de interface, movimento e experiência do usuário.",
      challenge:
        "Criar uma experiência memorável no desktop sem comprometer clareza, velocidade e usabilidade em dispositivos móveis.",
      solution:
        "Interface inspirada em sistemas operacionais, elementos arrastáveis, galeria de projetos e contato via WhatsApp, com comportamento adaptado ao mobile.",
      technologies: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
      status: "Publicado",
      cta: {
        label: "Visitar portfólio",
        href: "https://marvinrant.github.io/Portifolio/"
      },
      isPlaceholder: false
    }
  ],
  cta: {
    label: "Fazer meu diagnóstico",
    destination: "diagnostic",
    microcopy: "Descubra qual solução faz mais sentido para o momento do seu negócio."
  },
  bridge:
    "Se o seu cenário ainda não está em um case, o diagnóstico ajuda a começar pela conversa certa."
};
