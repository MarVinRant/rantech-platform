import { appRoutes, type AppPath, type RouteKey } from "@/config/routes";
export type RouteDefinition = { key: RouteKey; path: AppPath };
export const routes: RouteDefinition[] = (
  Object.entries(appRoutes) as [RouteKey, AppPath][]
).map(([key, path]) => ({ key, path }));
export function getRoute(pathname: string): RouteDefinition {
  return routes.find((route) => route.path === pathname) ?? routes[0];
}
