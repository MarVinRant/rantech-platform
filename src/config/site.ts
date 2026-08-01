export const siteConfig = {
  name: "RanTech",
  shortName: "RanTech",
  description:
    "Soluções digitais para pequenos negócios que precisam transmitir confiança, economizar tempo e conquistar mais oportunidades.",
  url: (import.meta.env.VITE_SITE_URL || "http://localhost:5173").replace(/\/$/, ""),
  locale: "pt-BR",
  contact: {
    email: "marcosranti@gmail.com",
    phone: "+55 (11) 98729-1623",
    location: "São Paulo/SP — Grajaú e extremo sul",
    hours: "Atendimento principal das 7h às 17h"
  },
  copyright: "RanTech Soluções Digitais"
} as const;
