import type { DiagnosticPillar, DiagnosticQuestionId } from "./types.ts";

export type DiagnosticOption = {
  value: string;
  label: string;
  exclusive?: boolean;
  impacts: Partial<Record<DiagnosticPillar, number>>;
};

export type DiagnosticQuestion = {
  id: DiagnosticQuestionId;
  title: string;
  description?: string;
  multiple?: boolean;
  maxSelections?: number;
  options: DiagnosticOption[];
};

const neutral = {};

export const diagnosticQuestions: DiagnosticQuestion[] = [
  {
    id: "segment",
    title: "Qual é o segmento principal do seu negócio?",
    options: [
      ["clinic", "Clínica ou saúde"],
      ["barbershop", "Barbearia ou beleza"],
      ["restaurant", "Restaurante ou alimentação"],
      ["commerce", "Móveis ou comércio"],
      ["professional", "Serviços profissionais"],
      ["services", "Serviços residenciais ou empresariais"],
      ["other", "Outro"]
    ].map(([value, label]) => ({ value, label, impacts: neutral }))
  },
  {
    id: "objective",
    title: "Qual é sua prioridade agora?",
    options: [
      {
        value: "clients",
        label: "Conquistar mais clientes",
        impacts: { acquisition: -2, presence: -1 }
      },
      {
        value: "credibility",
        label: "Transmitir mais credibilidade",
        impacts: { trust: -2, presence: -1 }
      },
      {
        value: "service",
        label: "Melhorar o atendimento",
        impacts: { communication: -2, journey: -1 }
      },
      { value: "save_time", label: "Economizar tempo", impacts: { efficiency: -2 } },
      {
        value: "organize",
        label: "Organizar processos",
        impacts: { efficiency: -2, journey: -1 }
      },
      {
        value: "scale",
        label: "Crescer sem sobrecarga",
        impacts: { efficiency: -2, acquisition: -1 }
      }
    ]
  },
  {
    id: "discovery",
    title: "Como novos clientes encontram sua empresa hoje?",
    description: "Selecione todas as opções que se aplicam.",
    multiple: true,
    options: [
      {
        value: "referrals",
        label: "Indicações",
        impacts: { trust: 1, acquisition: -1 }
      },
      {
        value: "instagram",
        label: "Instagram",
        impacts: { presence: 1, acquisition: 1 }
      },
      { value: "facebook", label: "Facebook", impacts: { presence: 1 } },
      { value: "google", label: "Google", impacts: { presence: 2, acquisition: 2 } },
      { value: "maps", label: "Google Maps", impacts: { presence: 2, trust: 1 } },
      {
        value: "website",
        label: "Site",
        impacts: { presence: 3, trust: 2, acquisition: 2 }
      },
      { value: "ads", label: "Anúncios", impacts: { acquisition: 2 } },
      {
        value: "foot_traffic",
        label: "Movimento no local",
        impacts: { acquisition: -1 }
      },
      {
        value: "unknown",
        label: "Não sei",
        exclusive: true,
        impacts: { acquisition: -3, presence: -2 }
      }
    ]
  },
  {
    id: "presence",
    title: "Como está sua presença digital?",
    options: [
      {
        value: "no_site",
        label: "Não tenho site",
        impacts: { presence: -3, trust: -2 }
      },
      {
        value: "social_only",
        label: "Tenho apenas redes sociais",
        impacts: { presence: -2, trust: -1 }
      },
      {
        value: "old_site",
        label: "Tenho um site antigo",
        impacts: { presence: -1, trust: -1 }
      },
      {
        value: "few_contacts",
        label: "Tenho site, mas ele gera poucos contatos",
        impacts: { presence: 1, acquisition: -2 }
      },
      {
        value: "organized",
        label: "Minha presença está organizada",
        impacts: { presence: 3, trust: 2, acquisition: 1 }
      },
      {
        value: "unknown",
        label: "Não sei avaliar",
        impacts: { presence: -2, trust: -1 }
      }
    ]
  },
  {
    id: "contact",
    title: "Como funciona o atendimento aos novos contatos?",
    options: [
      {
        value: "fast",
        label: "É rápido e organizado",
        impacts: { communication: 3, journey: 2, efficiency: 2 }
      },
      {
        value: "manual_ok",
        label: "Manual, mas atende a demanda",
        impacts: { communication: 1, efficiency: 0 }
      },
      {
        value: "slow",
        label: "Costuma ser lento",
        impacts: { communication: -2, journey: -2 }
      },
      {
        value: "unanswered",
        label: "Alguns contatos ficam sem resposta",
        impacts: { communication: -3, journey: -3 }
      },
      {
        value: "repeated",
        label: "Recebo muitas perguntas repetidas",
        impacts: { efficiency: -3, communication: -1 }
      },
      {
        value: "unknown_conversion",
        label: "Não sei quantos contatos viram clientes",
        impacts: { journey: -3, acquisition: -1 }
      }
    ]
  },
  {
    id: "time_drains",
    title: "O que mais consome seu tempo?",
    description: "Selecione até 3 opções.",
    multiple: true,
    maxSelections: 3,
    options: [
      {
        value: "questions",
        label: "Responder perguntas",
        impacts: { efficiency: -2, communication: -1 }
      },
      {
        value: "scheduling",
        label: "Agendamentos",
        impacts: { efficiency: -2, journey: -1 }
      },
      {
        value: "quotes",
        label: "Orçamentos",
        impacts: { efficiency: -2, journey: -1 }
      },
      {
        value: "followup",
        label: "Fazer acompanhamento",
        impacts: { efficiency: -2, journey: -2 }
      },
      { value: "data", label: "Organizar informações", impacts: { efficiency: -3 } },
      { value: "billing", label: "Cobranças e lembretes", impacts: { efficiency: -2 } },
      {
        value: "channels",
        label: "Atualizar canais digitais",
        impacts: { efficiency: -1, presence: -1 }
      },
      {
        value: "none",
        label: "Nenhuma dessas tarefas",
        exclusive: true,
        impacts: { efficiency: 3 }
      }
    ]
  },
  {
    id: "moment",
    title: "Qual frase descreve melhor o momento da empresa?",
    options: [
      {
        value: "starting",
        label: "Estou começando",
        impacts: { presence: -2, trust: -2, acquisition: -2 }
      },
      {
        value: "attract",
        label: "Preciso atrair mais clientes",
        impacts: { acquisition: -2 }
      },
      {
        value: "growing",
        label: "Estou crescendo e preciso organizar o atendimento",
        impacts: { communication: -1, efficiency: -2, journey: -1 }
      },
      {
        value: "stable",
        label: "Tenho demanda estável e quero automatizar",
        impacts: { presence: 1, trust: 1, acquisition: 1, efficiency: -1 }
      },
      {
        value: "scaling",
        label: "Quero escalar uma operação organizada",
        impacts: {
          presence: 2,
          trust: 2,
          acquisition: 2,
          communication: 2,
          journey: 2,
          efficiency: 1
        }
      },
      {
        value: "researching",
        label: "Ainda estou pesquisando possibilidades",
        impacts: { presence: -1, trust: -1, acquisition: -1 }
      }
    ]
  }
];
