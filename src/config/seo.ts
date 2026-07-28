import { siteConfig } from "@/config/site";
import type { SeoConfig } from "@/types/seo";

export const seoConfig = {
  titleTemplate: "%s | RanTech Solutions",
  defaultTitle: "RanTech Solutions | Presença digital com propósito",
  robots: "index, follow",
  favicons: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
  socialImage: new URL("/social-card.svg", siteConfig.url).toString()
} as const;

export const defaultSeo: SeoConfig = {
  title: seoConfig.defaultTitle,
  description: siteConfig.description,
  canonical: siteConfig.url,
  robots: seoConfig.robots,
  openGraph: {
    title: seoConfig.defaultTitle,
    description: siteConfig.description,
    url: siteConfig.url,
    type: "website",
    image: seoConfig.socialImage,
    locale: siteConfig.locale
  },
  twitter: {
    card: "summary_large_image",
    title: seoConfig.defaultTitle,
    description: siteConfig.description,
    image: seoConfig.socialImage
  }
};
