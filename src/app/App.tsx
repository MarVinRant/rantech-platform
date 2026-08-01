import { getRoute } from "@/app/routes";
import { AppShell } from "@/components/layout";
import { SeoManager } from "@/components/seo/SeoManager";
import { pageSeo } from "@/config/page-seo";
import { usePathname } from "@/lib/router";
import { HomePage } from "@/pages/home/HomePage";
import { DiagnosticPage } from "@/pages/diagnostic/DiagnosticPage";
import { PrivacyPage } from "@/pages/privacy/PrivacyPage";
import { AppProviders } from "@/providers/AppProviders";
import { trackEvent } from "@/services/analytics/trackEvent";

/** Application composition root. Future route modules are mounted inside this shell. */
export function App() {
  const route = getRoute(usePathname());

  useEffect(() => {
    trackEvent("page_view", { path: window.location.pathname });
  }, [route.key]);

  return (
    <AppProviders>
      <AppShell>
        <SeoManager config={pageSeo[route.key]} />
        {route.key === "home" && <HomePage />}
        {route.key === "diagnostic" && <DiagnosticPage />}
        {route.key === "privacy" && <PrivacyPage />}
      </AppShell>
    </AppProviders>
  );
}
import { useEffect } from "react";
