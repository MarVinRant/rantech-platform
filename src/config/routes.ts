export const appRoutes = {
  home: "/",
  services: "/servicos",
  portfolio: "/portfolio",
  diagnostic: "/diagnostico",
  about: "/sobre",
  contact: "/contato"
} as const;

export type RouteKey = keyof typeof appRoutes;
export type AppPath = (typeof appRoutes)[RouteKey];
