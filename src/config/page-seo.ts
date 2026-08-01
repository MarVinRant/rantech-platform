import { appRoutes, type RouteKey } from "@/config/routes";
import { siteConfig } from "@/config/site";
import { seoConfig } from "@/config/seo";
import { homeStructuredData } from "@/config/structured-data";
import type { SeoConfig } from "@/types/seo";

const title = (value: string) => seoConfig.titleTemplate.replace("%s", value);
const page = (
  path: string,
  label: string,
  structuredData?: SeoConfig["structuredData"]
): SeoConfig => ({
  title: title(label),
  description: siteConfig.description,
  canonical: `${siteConfig.url}${path === "/" ? "" : path}`,
  robots: seoConfig.robots,
  structuredData,
  openGraph: {
    title: title(label),
    description: siteConfig.description,
    url: `${siteConfig.url}${path === "/" ? "" : path}`,
    type: "website",
    image: seoConfig.socialImage,
    locale: siteConfig.locale
  },
  twitter: {
    card: "summary_large_image",
    title: title(label),
    description: siteConfig.description,
    image: seoConfig.socialImage
  }
});
export const pageSeo: Record<RouteKey, SeoConfig> = {
  home: page(appRoutes.home, "Presença digital com propósito", homeStructuredData),
  services: page(appRoutes.home, "Presença digital com propósito", homeStructuredData),
  portfolio: page(appRoutes.home, "Presença digital com propósito", homeStructuredData),
  contact: page(appRoutes.home, "Presença digital com propósito", homeStructuredData),
  diagnostic: page(appRoutes.diagnostic, "Diagnóstico de crescimento"),
  privacy: page(appRoutes.privacy, "Política de privacidade")
};
