import { defaultSeo } from "@/config/seo";
import type { SeoConfig } from "@/types/seo";

export function mergeSeoConfig(config: Partial<SeoConfig> = {}): SeoConfig {
  return {
    ...defaultSeo,
    ...config,
    openGraph: {
      ...defaultSeo.openGraph,
      ...config.openGraph
    }
  };
}
