import { getRoute } from "@/app/routes";
import { AppShell } from "@/components/layout";
import { SeoManager } from "@/components/seo/SeoManager";
import { pageSeo } from "@/config/page-seo";
import { usePathname } from "@/lib/router";
import { HomePage } from "@/pages/home/HomePage";
import { AppProviders } from "@/providers/AppProviders";

/** Application composition root. Future route modules are mounted inside this shell. */
export function App() {
  const route = getRoute(usePathname());

  return (
    <AppProviders>
      <AppShell>
        <SeoManager config={pageSeo[route.key]} />
        {route.key === "home" && <HomePage />}
      </AppShell>
    </AppProviders>
  );
}
