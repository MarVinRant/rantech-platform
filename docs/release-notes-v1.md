# RanTech Platform — Release Candidate 1

## Visão geral

RC1 consolida a Home institucional da RanTech como uma experiência de posicionamento, apresentação de capacidades e convite ao diagnóstico. A plataforma prioriza clareza, tecnologia aplicada e conversa consultiva.

## Arquitetura e stack

- React, TypeScript e Vite.
- Tailwind CSS com Design System de tokens e temas claro/escuro.
- AppShell com Navbar, main landmark e Footer.
- Conteúdo modular em `src/content/home`.
- SEO centralizado e JSON-LD na Home.
- GSAP carregado sob demanda para microinterações e reveals, respeitando `prefers-reduced-motion`.

## Estrutura entregue

- Home com Hero, confiança, problemas, método, soluções, capacidades, portfólio, diagnóstico, FAQ e CTA final.
- Componentes reutilizáveis de UI, layout, storytelling, soluções, portfólio e conversão.
- Robots, sitemap de uma única URL publicada e manifest básicos.

## Funcionalidades disponíveis

- Navegação responsiva e menu mobile com suporte a Escape.
- Tema claro/escuro persistente.
- CTAs direcionados às rotas configuradas.
- Accordion acessível para FAQ.
- Metatags, OpenGraph, Twitter Cards e JSON-LD para Organization, WebSite e FAQPage.

## Pendências conhecidas

### Bloqueadores de publicação pública

1. As rotas `/servicos`, `/portfolio`, `/diagnostico`, `/sobre` e `/contato` estão configuradas, mas atualmente renderizam apenas o AppShell. Elas precisam de conteúdo ou redirecionamento aprovado antes de divulgar os CTAs correspondentes.
2. O Portfólio apresenta apenas placeholders identificados como `Em breve`; publicar casos reais autorizados ou manter esta expectativa explícita na decisão de lançamento.
3. `social-card.svg` é provisório e não possui a dimensão recomendada para previews OpenGraph/Twitter.
4. Contato e telefone em `siteConfig` são provisórios e devem ser confirmados antes do deploy público.

### Melhorias recomendadas

- Prerender/SSR para disponibilizar SEO e JSON-LD a crawlers sem JavaScript.
- Lighthouse e auditoria manual por viewport, leitor de tela e teclado em ambiente de preview.
- CI para ESLint, TypeScript, Prettier e build.
- Sitemaps adicionais quando páginas internas reais forem publicadas.

## Checklist de deploy

- [ ] Confirmar domínio final em `siteConfig.url`.
- [ ] Confirmar e-mails, telefone e redes sociais.
- [ ] Substituir social card provisório.
- [ ] Resolver rotas internas vazias ou redirecioná-las conforme decisão aprovada.
- [ ] Adicionar casos reais autorizados ou revisar a exposição do Portfólio.
- [ ] Configurar hospedagem com fallback SPA e HTTPS.
- [ ] Rodar TypeScript, Prettier, ESLint e build em CI.
- [ ] Rodar Lighthouse e validar Core Web Vitals no ambiente publicado.
- [ ] Validar sitemap, robots e dados estruturados com ferramentas de busca.

## Roadmap pós-lançamento

1. Fluxo funcional de diagnóstico.
2. Páginas internas de serviços, portfólio, sobre e contato.
3. Cases reais e social card final.
4. Integrações de CRM, automação e analytics em sprints aprovadas.
5. Prerender/SSR e monitoramento de Web Vitals.

## Atualização de 30/07/2026 — V1 funcional local

### Concluído

- Identidade Visual V2 aplicada com logo, favicon, paleta e tipografia aprovados.
- Rotas funcionais `/`, `/diagnostico` e `/privacidade`; navegação da Home por âncoras.
- Diagnóstico de 7 perguntas, captura com consentimento, resultado por pilares, recomendações e fallback explícito.
- Growth Engine `1.0.0` determinístico e compartilhado entre frontend e Edge Function.
- Migrations para leads, respostas, scores, recomendações, histórico de pipeline, rate limit e `lead_overview`.
- RLS fechado para acesso anônimo, gravação atômica/idempotente e score recalculado no servidor.
- Turnstile, honeypot, limite de tentativas, validação de origem e mensagem segura para WhatsApp.
- Social card 1200×630, configuração SPA da Vercel, README e checklist de go-live.
- Build de produção, lint sem erros, 10 testes automatizados e inspeção visual desktop/mobile aprovados localmente.

### Dependências externas antes do go-live

1. Criar/selecionar Supabase, aplicar migrations, implantar a Edge Function e configurar secrets.
2. Criar Cloudflare Turnstile e configurar site key/secret.
3. Criar preview na Vercel e preencher as variáveis descritas no README.
4. Fornecer ou conectar os repositórios e URLs de Rango da Hora, Ateliê Rantigueri e Barbearia JC. Nenhum case foi publicado sem verificação de autoria, estado e autorização.
5. Confirmar os dados jurídicos definitivos da controladora e validar a minuta LGPD.
6. Aprovar separadamente qualquer ativação de GA4 ou Meta Pixel; a camada de eventos existe, mas provedores externos permanecem desligados.
7. Fazer o teste ponta a ponta no preview com Supabase/Turnstile reais e executar Lighthouse nesse ambiente.
