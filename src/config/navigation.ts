import { appRoutes } from "@/config/routes";

export type NavigationItem = { label: string; href: string };

export const navigationConfig = {
  primary: [
    { label: "Serviços", href: "/#servicos" },
    { label: "Projetos", href: "/#projetos" },
    { label: "Método", href: "/#metodo" },
    { label: "Contato", href: "/#contato" }
  ],
  footer: [
    { label: "Início", href: appRoutes.home },
    { label: "Serviços", href: "/#servicos" },
    { label: "Projetos", href: "/#projetos" },
    { label: "Diagnóstico", href: appRoutes.diagnostic },
    { label: "Privacidade", href: appRoutes.privacy },
    { label: "Contato", href: "/#contato" }
  ],
  cta: { label: "Fazer diagnóstico", href: appRoutes.diagnostic }
} as const;
