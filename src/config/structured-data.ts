import { faqContent } from "@/content/home";
import { siteConfig } from "@/config/site";
import type { JsonLd } from "@/types/seo";

const siteUrl = siteConfig.url.replace(/\/$/, "");

export const organizationStructuredData: JsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: siteConfig.name,
  url: siteUrl
};

export const websiteStructuredData: JsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: siteConfig.name,
  url: siteUrl,
  inLanguage: siteConfig.locale
};

export const faqStructuredData: JsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqContent.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer }
  }))
};

export const homeStructuredData = [
  organizationStructuredData,
  websiteStructuredData,
  faqStructuredData
];
