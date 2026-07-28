import { appRoutes, type RouteKey } from "@/config/routes";

export type NavigationItem = { label: string; route: RouteKey; href: string };

const item = (label: string, route: RouteKey): NavigationItem => ({
  label,
  route,
  href: appRoutes[route]
});

export const navigationConfig = {
  primary: [
    item("Serviços", "services"),
    item("Portfólio", "portfolio"),
    item("Sobre", "about"),
    item("Contato", "contact")
  ],
  footer: [
    item("Início", "home"),
    item("Serviços", "services"),
    item("Portfólio", "portfolio"),
    item("Diagnóstico", "diagnostic"),
    item("Sobre", "about"),
    item("Contato", "contact")
  ],
  cta: item("Solicitar diagnóstico", "diagnostic")
} as const;
