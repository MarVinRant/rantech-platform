import { useEffect } from "react";
import { seoConfig } from "@/config/seo";
import { siteConfig } from "@/config/site";
import type { JsonLd, SeoConfig } from "@/types/seo";

const STRUCTURED_DATA_ID = "rantech-structured-data";

function setMeta(attribute: "name" | "property", key: string, content: string) {
  let element = document.head.querySelector<HTMLMetaElement>(
    `meta[${attribute}="${key}"]`
  );
  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.append(element);
  }
  element.content = content;
}

function setLink(rel: string, href: string, type?: string) {
  let element = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!element) {
    element = document.createElement("link");
    element.rel = rel;
    document.head.append(element);
  }
  element.href = href;
  if (type) element.type = type;
}

function setStructuredData(data?: JsonLd[]) {
  const existing = document.getElementById(
    STRUCTURED_DATA_ID
  ) as HTMLScriptElement | null;
  if (!data?.length) {
    existing?.remove();
    return;
  }
  const script: HTMLScriptElement = existing ?? document.createElement("script");
  script.id = STRUCTURED_DATA_ID;
  script.type = "application/ld+json";
  script.textContent = JSON.stringify(data).replace(/</g, "\\u003c");
  if (!existing) document.head.append(script);
}

/** Applies central page metadata and route-appropriate structured data to the document. */
export function SeoManager({ config }: { config: SeoConfig }) {
  useEffect(() => {
    document.title = config.title;
    setMeta("name", "description", config.description);
    setMeta("name", "robots", config.robots);
    setLink("canonical", config.canonical);
    setMeta("property", "og:title", config.openGraph.title);
    setMeta("property", "og:description", config.openGraph.description);
    setMeta("property", "og:url", config.openGraph.url);
    setMeta("property", "og:type", config.openGraph.type);
    setMeta("property", "og:image", config.openGraph.image);
    setMeta("property", "og:locale", config.openGraph.locale);
    setMeta("property", "og:site_name", siteConfig.name);
    setMeta("name", "twitter:card", config.twitter.card);
    setMeta("name", "twitter:title", config.twitter.title);
    setMeta("name", "twitter:description", config.twitter.description);
    setMeta("name", "twitter:image", config.twitter.image);
    setStructuredData(config.structuredData);
    seoConfig.favicons.forEach((icon) => setLink(icon.rel, icon.href, icon.type));
  }, [config]);

  return null;
}
