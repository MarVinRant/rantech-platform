export const appRoutes = {
  home: "/",
  services: "/#servicos",
  portfolio: "/#projetos",
  contact: "/#contato",
  diagnostic: "/diagnostico",
  privacy: "/privacidade"
} as const;

export type RouteKey = keyof typeof appRoutes;
export type AppPath = (typeof appRoutes)[RouteKey];
