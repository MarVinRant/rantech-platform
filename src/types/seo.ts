export type JsonLd = Record<string, unknown>;

export type SeoConfig = {
  title: string;
  description: string;
  canonical: string;
  robots: string;
  structuredData?: JsonLd[];
  openGraph: {
    title: string;
    description: string;
    url: string;
    type: "website" | "article";
    image: string;
    locale: string;
  };
  twitter: {
    card: "summary" | "summary_large_image";
    title: string;
    description: string;
    image: string;
  };
};
