# SEO

## Implementado

- Titles, description, canonical, robots, OpenGraph, Twitter Cards e favicon são centralizados em `src/config` e aplicados por `SeoManager`.
- A URL de imagem social agora é absoluta.
- A Home publica JSON-LD de `Organization`, `WebSite` e `FAQPage` com dados presentes no projeto.
- `public/robots.txt` permite rastreamento da aplicação.

## Limitações conhecidas

A aplicação é uma SPA. Metatags e JSON-LD são aplicados no cliente, o que pode limitar crawlers e prévias sociais que não executam JavaScript. Para SEO de produção completo, adotar prerender/SSR ou geração estática é a melhoria recomendada.

A atual `social-card.svg` é um asset provisório. Antes do lançamento, substituir por uma imagem social final adequada a OpenGraph/Twitter, sem alterar a configuração central.

Não foi criado `LocalBusiness` porque o projeto não contém endereço físico e dados locais verificáveis.
