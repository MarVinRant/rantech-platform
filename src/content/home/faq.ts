import type { FaqItem } from "./types";
export const faqContent: {
  eyebrow: string;
  title: string;
  description: string;
  items: FaqItem[];
  bridge: string;
} = {
  eyebrow: "Perguntas frequentes",
  title: "O que você precisa saber antes de começar.",
  description:
    "Cada projeto é conversado de acordo com o contexto. Estas respostas mostram como a RanTech trabalha de forma geral.",
  items: [
    {
      question: "Que tipos de projetos a RanTech desenvolve?",
      answer:
        "A RanTech trabalha com landing pages, sites institucionais, automações e aplicações de IA voltadas a necessidades práticas de presença digital, atendimento e operação."
    },
    {
      question: "Qual é o prazo de um projeto?",
      answer:
        "O prazo depende do escopo, da disponibilidade de informações e das integrações necessárias. Ele é alinhado com clareza antes do início da construção."
    },
    {
      question: "Como funciona o orçamento?",
      answer:
        "A proposta é preparada depois de entender a necessidade, as prioridades e o escopo. Assim, o investimento conversa com o que será realmente entregue."
    },
    {
      question: "Posso começar por uma solução menor?",
      answer:
        "Sim. Muitas vezes o melhor caminho é resolver primeiro o ponto mais urgente e evoluir a presença ou a operação em etapas."
    },
    {
      question: "A RanTech oferece manutenção e suporte?",
      answer:
        "As necessidades de acompanhamento, ajustes e evolução são definidas no escopo do projeto para que as responsabilidades fiquem claras."
    },
    {
      question: "Hospedagem e alterações estão incluídas?",
      answer:
        "Esses itens dependem da solução escolhida e são detalhados na proposta. O objetivo é evitar surpresas sobre o que está incluído."
    },
    {
      question: "A RanTech também trabalha com automações e IA?",
      answer:
        "Sim, quando esses recursos fazem sentido para o processo. A recomendação parte do problema a resolver, não da tecnologia por si só."
    },
    {
      question: "O que acontece depois da entrega?",
      answer:
        "A entrega inclui o alinhamento sobre o que foi construído e pode abrir uma conversa sobre melhorias ou próximos ciclos, conforme a necessidade."
    }
  ],
  bridge:
    "Se o seu contexto pede uma conversa mais específica, o próximo passo pode começar sem pressão."
};
