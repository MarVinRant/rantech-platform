# RanTech Platform Blueprint

Sprint: 0
Status: Planejamento
Data: 2026-07-26

## 1. Visao Geral do Produto

A Plataforma Oficial da RanTech nao deve ser tratada como um site institucional comum. Ela deve funcionar como um produto digital de posicionamento, conversao, prova de capacidade tecnica e base evolutiva para os proximos anos da empresa.

A plataforma precisa mostrar, pela propria experiencia, que a RanTech domina aquilo que vende:

- Sites institucionais.
- Landing pages.
- Automacoes.
- Agentes de IA.
- Diagnostico consultivo.
- Experiencias digitais de alta qualidade.

O visitante ideal deve sair com uma percepcao clara: a RanTech entende negocios locais, sabe transformar presenca digital em confianca e consegue aplicar tecnologia de forma pratica, elegante e orientada a resultado.

### Objetivo Central

Converter visitantes qualificados em conversas consultivas por meio de um diagnostico gratuito/inteligente, ao mesmo tempo em que posiciona a RanTech como uma startup de tecnologia, nao como agencia comum.

### Promessa Principal

"Seu negocio merece mais do que um site. Merece uma presenca digital que gera confianca, economiza tempo e cria oportunidades."

### Papel da Plataforma

- Ser a vitrine premium da RanTech.
- Educar o visitante sobre o valor de tecnologia aplicada.
- Demonstrar metodo, qualidade visual e capacidade tecnica.
- Apresentar produtos sem comoditizar a oferta.
- Gerar leads via diagnostico inteligente.
- Organizar portfolio e cases.
- Servir como base futura para automacoes, IA, CRM e dashboards.

## 2. Principios Estrategicos

### 2.1 Produto, Nao Site

Cada secao deve ter funcao de produto: orientar, qualificar, demonstrar, converter ou reduzir friccao. Elementos puramente decorativos devem ser evitados.

### 2.2 Diagnostico Antes da Proposta

A experiencia deve reforcar a filosofia comercial da RanTech: entender primeiro, recomendar depois. O CTA principal deve conduzir para diagnostico ou demonstracao, nao para "comprar site".

### 2.3 Tecnologia Humana

A interface deve comunicar inovacao sem frieza. A RanTech deve parecer inteligente, organizada e sofisticada, mas ainda proxima de pequenos empreendedores.

### 2.4 Motion Com Proposito

Toda animacao deve melhorar compreensao, navegacao, hierarquia ou conversao. Nada deve existir apenas por parecer bonito.

### 2.5 Escalabilidade

A arquitetura deve permitir adicionar novas paginas, cases, servicos, fluxos de diagnostico, integracoes e recursos de IA sem reescrever a base.

## 3. Arquitetura Completa

### Stack Recomendada

- React: UI componentizada.
- Vite: build rapido, DX simples e excelente performance.
- TypeScript: seguranca de tipos e escalabilidade.
- TailwindCSS: design tokens, utilitarios e consistencia visual.
- GSAP Premium: animacoes principais e motion system.
- GSAP Flip: transicoes entre estados e reorganizacao de cards/portfolio.
- GSAP ScrollTrigger: narrativas guiadas por scroll.
- GSAP SplitText: entrada tipografica premium.
- Lenis: scroll suave controlado.
- Shadcn/UI: base acessivel para componentes estruturais.
- Lucide Icons: iconografia consistente.
- Supabase: persistencia futura de leads, diagnosticos, cases e conteudo.
- Vercel: deploy, preview, analytics e edge.
- Framer Motion: uso pontual apenas quando for melhor para estados locais simples.
- React Three Fiber: uso apenas se houver cena 3D com valor real para a narrativa.

### Camadas da Aplicacao

1. Presentation Layer: paginas, secoes e componentes visuais.
2. Design System Layer: tokens, componentes base, temas, utilitarios.
3. Motion Layer: timelines, hooks de animacao, helpers GSAP, configuracoes Lenis.
4. Content Layer: dados estruturados de servicos, cases, FAQ, tecnologias e copy.
5. Interaction Layer: diagnostico, formularios, filtros, tabs e interacoes de portfolio.
6. Integration Layer: Supabase, analytics, CRM, automacoes e IA futura.

## 4. Organizacao das Pastas

Estrutura planejada para Sprint 1:

```txt
src/
  app/
    App.tsx
    routes.tsx
  assets/
    brand/
    images/
    videos/
    mockups/
    portfolio/
    icons/
  components/
    ui/
    layout/
    sections/
    motion/
    portfolio/
    diagnostic/
    forms/
    shared/
  content/
    home/
    services/
    portfolio/
    diagnostic/
    faq/
    technologies/
    seo/
    shared/
  config/
    site.ts
    navigation.ts
    routes.ts
    seo.ts
    social.ts
    animations.ts
  services/
    analytics/
    supabase/
    diagnostic/
    whatsapp/
    portfolio/
  hooks/
    useLenis.ts
    usePrefersReducedMotion.ts
    useMediaQuery.ts
    useScrollDirection.ts
    useGsapContext.ts
  lib/
    cn.ts
    constants.ts
    seo.ts
    analytics.ts
    supabase.ts
  motion/
    gsap.ts
    timelines/
    effects/
    scroll/
    flip/
  providers/
    ThemeProvider.tsx
    MotionProvider.tsx
    LenisProvider.tsx
    AnalyticsProvider.tsx
  styles/
    globals.css
    tokens.css
  types/
    service.ts
    portfolio.ts
    diagnostic.ts
    seo.ts
```

### Regra de Organizacao

- `components/ui`: componentes primitivos reutilizaveis.
- `components/sections`: secoes da pagina principal.
- `components/motion`: wrappers visuais animados.
- `motion`: logica de animacao, nunca misturada sem criterio dentro dos componentes.
- `content`: dados editaveis e copy estruturada.
- `lib`: utilitarios sem UI.
- `providers`: contextos globais.
- `assets`: midia local otimizada.

### Estrutura Modular de Conteudo

```txt
content/
  home/
    hero.ts
    method.ts
    problems.ts
    solutions.ts
    cta.ts
  services/
    landing-pages.ts
    institutional-sites.ts
    automations.ts
    ai-agents.ts
    index.ts
  portfolio/
    cases.ts
    categories.ts
    featured.ts
  diagnostic/
    questions.ts
    results.ts
    recommendations.ts
  faq/
    general.ts
    services.ts
    diagnostic.ts
  technologies/
    stack.ts
    integrations.ts
  seo/
    pages.ts
    schemas.ts
  shared/
    labels.ts
    ctas.ts
    metrics.ts
```

Responsabilidade: `content/` deve armazenar copy, listas, dados editoriais e estruturas de conteudo consumidas pelos componentes. Componentes nao devem depender de textos hardcoded quando o conteudo puder mudar no futuro.

### Configuracoes Globais

```txt
config/
  site.ts
  navigation.ts
  routes.ts
  seo.ts
  social.ts
  animations.ts
```

- `site.ts`: dados globais da marca, nome, dominio, descricao curta e contatos principais.
- `navigation.ts`: links de navbar, footer, mobile menu e CTAs persistentes.
- `routes.ts`: mapa centralizado de rotas internas e slugs publicos.
- `seo.ts`: defaults globais de title, description, Open Graph e robots.
- `social.ts`: links sociais, WhatsApp, mensagens pre-preenchidas e canais oficiais.
- `animations.ts`: duracoes, easings, thresholds e flags globais de motion.

### Camada de Servicos

```txt
services/
  analytics/
  supabase/
  diagnostic/
  whatsapp/
  portfolio/
```

- `analytics/`: eventos de conversao, cliques em CTA, progresso do diagnostico e leitura de secoes.
- `supabase/`: cliente, queries, persistencia de leads, respostas do diagnostico e cases futuros.
- `diagnostic/`: regras de pontuacao, recomendacoes, segmentacao e montagem do resultado.
- `whatsapp/`: geracao de links, mensagens contextuais e encaminhamento de leads qualificados.
- `portfolio/`: filtros, normalizacao de cases, ordenacao e regras de exibicao.

### Convencoes

1. Componentes React usam PascalCase.
2. Hooks usam prefixo `use`.
3. Arquivos de conteudo usam kebab-case ou nomes por dominio.
4. Animacoes GSAP usam nomes por intencao: `heroIntro`, `portfolioFlip`, `diagnosticReveal`.
5. Imports externos antes de imports internos.
6. Imports internos seguem ordem: config, content, services, hooks, components, assets.
7. Assets devem ser nomeados por contexto e finalidade.
8. Paginas importam secoes; secoes importam componentes.
9. Componentes nao acessam Supabase diretamente.
10. Copy editavel deve ficar em `content/`.
11. Configuracao global deve ficar em `config/`.
12. Logica de integracao deve ficar em `services/`.
13. Motion reutilizavel deve ficar em `motion/`.
14. Tipos compartilhados devem ficar em `types/`.
15. Nenhuma secao deve misturar dados, integracao, animacao complexa e UI sem separacao clara.

## 5. Organizacao dos Componentes

### Componentes Base

- Button.
- Badge.
- Card.
- Section.
- Container.
- Heading.
- Eyebrow.
- Stat.
- Tabs.
- Accordion.
- Input.
- Textarea.
- Select.
- Toggle.
- Modal.
- Tooltip.
- VideoFrame.
- MockupFrame.

### Componentes de Layout

- Navbar.
- MobileMenu.
- Footer.
- PageShell.
- SectionShell.
- Grid.
- SplitLayout.
- StickyCTA.

### Componentes de Produto

- ServiceCard.
- SolutionPathCard.
- MethodStep.
- PortfolioCaseCard.
- PortfolioShowcase.
- DiagnosticQuestion.
- DiagnosticProgress.
- DiagnosticResult.
- TechPill.
- ProcessTimeline.
- CaseMetric.

### Componentes Motion

- SplitTextReveal.
- ScrollReveal.
- ParallaxLayer.
- MagneticButton.
- FlipGrid.
- CursorLight.
- SectionProgress.
- AnimatedMetric.
- FloatingMockup.

## 6. Organizacao das Paginas

### V1

- `/`: plataforma principal.
- `/diagnostico`: fluxo de diagnostico inteligente.
- `/portfolio`: cases e projetos.
- `/solucoes`: pagina hub de produtos.
- `/privacidade`: politica de privacidade.

### Futuro

- `/cases/[slug]`: case individual.
- `/solucoes/sites-institucionais`.
- `/solucoes/landing-pages`.
- `/solucoes/automacoes`.
- `/solucoes/agentes-de-ia`.
- `/playbook`: versao publica/curada do pensamento RanTech.
- `/blog` ou `/insights`: SEO e autoridade.
- `/dashboard`: area futura para clientes.

## 7. Fluxo de Navegacao

### Navegacao Principal

- Metodo.
- Solucoes.
- Projetos.
- Diagnostico.
- Tecnologias.
- FAQ.

### CTA Principal

"Solicitar diagnostico gratuito"

### CTA Secundario

"Falar no WhatsApp"

### Fluxo Ideal

1. Visitante chega pelo hero.
2. Entende promessa e posicionamento.
3. Ve metodo RanTech.
4. Enxerga solucoes por problema.
5. Ve portfolio/provas.
6. Interage com diagnostico.
7. Recebe resultado orientativo.
8. E direcionado para WhatsApp ou formulario qualificado.

## 8. Mapa Completo do Site

### Home

1. Navbar.
2. Hero premium.
3. Barra de confianca: prazo, suporte, parceria, diagnostico.
4. Secao de problema: "Nao e sobre ter mais um site."
5. Metodo RanTech.
6. Solucoes por objetivo.
7. Portfolio interativo.
8. Diagnostico inteligente teaser.
9. Tecnologias e stack.
10. Prova social/cases.
11. FAQ.
12. CTA final.
13. Footer.

### Diagnostico

1. Introducao.
2. Perguntas por etapas.
3. Resultado personalizado.
4. Solucao sugerida.
5. CTA WhatsApp/formulario.
6. Preparacao futura para Claudete.

### Portfolio

1. Galeria por segmento.
2. Filtros: site, landing page, automacao, IA.
3. Case cards.
4. Modal/detalhe.
5. Antes/depois.
6. CTA contextual.

### Solucoes

1. Landing Pages.
2. Sites Institucionais.
3. Automacoes.
4. Agentes de IA.
5. Comparativo por momento do cliente.

## 9. Component Library

### Filosofia

A biblioteca deve parecer um sistema de startup SaaS premium: precisa, limpa, tecnica e elegante.

### Componentes Obrigatorios na Base

- Button: primary, secondary, ghost, outline, WhatsApp, diagnostic.
- Card: default, interactive, glass, metric, case, service.
- Badge: neutral, premium, live, recommended.
- SectionHeader: eyebrow, title, description.
- Input: default, error, success, disabled.
- Accordion: FAQ.
- Tabs: solucoes/portfolio.
- Modal/Sheet: detalhes de case.
- Progress: diagnostico.
- Stepper: metodo e fluxo de perguntas.
- MockupFrame: desktop/mobile.
- VideoFrame: portfolio.

### Regras

- Componentes nao devem carregar copy fixa quando puderem receber dados.
- Estados de hover/focus/active devem ser consistentes.
- Todo componente interativo deve ter foco visivel.
- Componentes motion devem respeitar `prefers-reduced-motion`.

## 10. Design System

### Personalidade Visual

- Startup de tecnologia.
- Consultoria premium.
- Precisao operacional.
- Inteligencia aplicada.
- Proximidade humana.

### Direcao Visual

- Fundo principal escuro/azul profundo.
- Superficies em camadas.
- Dourado como acento de valor.
- Branco/off-white para contraste.
- Linhas finas, grid sutil, brilho controlado.
- Mockups reais e interfaces como prova.
- Poucos elementos decorativos, todos com funcao narrativa.

### Tokens Principais

- Background: azul quase preto.
- Surface: azul escuro elevado.
- Surface Alt: azul grafite.
- Foreground: branco suave.
- Muted: cinza azulado.
- Primary: dourado RanTech.
- Accent: ciano/azul eletrico pontual.
- Success: verde discreto para status.
- Warning: amber controlado.
- Border: branco com baixa opacidade.

### Design Tokens Fundamentais

**Colors**

Estruturar tokens por papel, nao por nome visual. A base deve separar `background`, `surface`, `text`, `border`, `brand`, `accent`, `feedback` e `overlay`. Valores finais serao refinados durante a construcao visual, mas a estrategia deve permitir dark mode, estados interativos e consistencia entre secoes.

**Typography**

Definir tokens para familia, peso, escala, line-height e tracking. A plataforma deve separar tipografia editorial de titulos, texto funcional de UI e fonte mono para dados, status, codigo e metricas.

**Spacing**

Usar escala progressiva para paddings, gaps, containers e rhythm vertical. Espacamento deve garantir leitura premium, boa densidade em mobile e consistencia entre secoes longas.

**Radius**

Definir raios por tipo de componente: controles pequenos, cards, superficies, mockups e modais. A estrategia deve evitar excesso de arredondamento para manter percepcao tecnica e sofisticada.

**Shadows**

Separar sombras de elevacao, glow, foco e profundidade. Sombras devem ser sutis no dark mode e usadas para hierarquia, nao decoracao.

**Motion**

Centralizar duracoes, delays, easings, staggers e thresholds. Tokens de motion devem respeitar `prefers-reduced-motion` e diferenciar microinteracoes, reveals, transicoes de layout e narrativas por scroll.

**Breakpoints**

Definir breakpoints por comportamento de layout: mobile, tablet, desktop e wide. A estrategia deve priorizar composicoes fluidas antes de excecoes por breakpoint.

## 11. Motion System

### Filosofia

Motion deve parecer inteligencia em funcionamento. A animacao deve guiar o olhar, explicar mudancas de estado e aumentar percepcao de qualidade.

### Onde Usar GSAP

**Flip**

- Reorganizacao de cards de solucoes.
- Portfolio filtravel.
- Transicao entre preview desktop/mobile.
- Diagnostico: cards de respostas que viram resultado.
- Comparativo "antes/depois" de presenca digital.

**ScrollTrigger**

- Storytelling do problema para solucao.
- Metodo RanTech por etapas.
- Portfolio com cenas fixas.
- Numeros/métricas entrando no momento certo.
- Secao de tecnologias com progressao por scroll.

**SplitText**

- Hero headline.
- Frases-chave de posicionamento.
- Titulos de secoes importantes.
- CTA final, com uso moderado.

**Timeline**

- Sequencia inicial do hero.
- Entrada da navbar + headline + mockup + metricas.
- Diagnostico simulado.
- Transicao de portfolio.

**Parallax**

- Camadas de background.
- Mockups em profundidade.
- Luzes sutis.
- Nunca em textos longos ou elementos essenciais.

**Reveal**

- Cards de servico.
- Cases.
- FAQ.
- Blocos de tecnologia.

**Microinteracoes**

- Hover de botoes.
- Magnetic CTA leve.
- Cards com profundidade.
- Input focus.
- Tabs.
- Accordion.

### Regras de Motion

- Duração curta para UI: 150ms a 300ms.
- Duração media para secoes: 500ms a 900ms.
- Easing premium: `power2.out`, `power3.out`, `expo.out`.
- Evitar bounce exagerado.
- Evitar animacoes infinitas em elementos de leitura.
- Reduzir motion em mobile quando prejudicar performance.
- Sempre respeitar `prefers-reduced-motion`.

## 12. Estrategia SEO

### Objetivos SEO

- RanTech Solutions.
- Sites para pequenos negocios.
- Landing pages profissionais.
- Criacao de sites institucionais.
- Automacoes para empresas.
- Agentes de IA para atendimento.
- Presenca digital para clinicas, comercios e prestadores locais.

### Estrutura SEO

- Title unico por pagina.
- Meta description orientada a valor.
- H1 unico.
- H2 organizando secoes.
- Schema Organization.
- Schema LocalBusiness se aplicavel.
- Schema FAQ.
- Open Graph.
- Sitemap.
- Robots.
- URLs descritivas.

### Conteudo Futuro

- Guias por segmento.
- Cases.
- Comparativos: landing page vs site institucional.
- Conteudo sobre automacoes.
- Conteudo sobre IA para pequenos negocios.

## 13. Estrategia Performance

### Metas

- Lighthouse acima de 95.
- LCP abaixo de 2.5s.
- CLS abaixo de 0.1.
- INP baixo.
- JS inicial controlado.
- Imagens otimizadas.
- Videos lazy-loaded.

### Decisoes

- Carregar GSAP somente onde necessario.
- Separar secoes pesadas com lazy loading.
- Evitar React Three Fiber na primeira versao se nao houver necessidade real.
- Usar assets responsivos.
- Evitar videos autoplay pesados em mobile.
- Preload apenas de fontes e imagem critica.
- Usar `font-display: swap`.

## 14. Estrategia de Lazy Loading

### Lazy Load Obrigatorio

- Portfolio completo.
- Videos.
- Mockups secundarios.
- Diagnostico inteligente se estiver fora da dobra.
- Componentes 3D, se existirem.
- Secoes abaixo do primeiro bloco critico.

### Nao Fazer Lazy Load

- Navbar.
- Hero copy.
- CTA principal.
- CSS critico.
- Imagem/mockup principal se for LCP.

## 15. Estrategia para Imagens

### Tipos de Imagem

- Brand: logo e simbolos.
- Mockups: desktop/mobile.
- Portfolio: screenshots de projetos.
- Background: texturas, luzes e gradientes.
- Pessoas: usar apenas se houver intencao clara de proximidade.

### Regras

- Usar WebP/AVIF sempre que possivel.
- Definir width/height para evitar CLS.
- Criar variantes mobile.
- Evitar stock generico.
- Preferir projetos reais da RanTech.
- Usar screenshots dentro de mockups bem compostos.

## 16. Estrategia para Videos

### Uso Recomendado

- Portfolio interativo.
- Hero somente se altamente otimizado.
- Demonstracao de fluxos.
- Antes/depois.
- Diagnostico inteligente em acao.

### Regras

- Videos curtos.
- Sem audio por padrao.
- Poster obrigatorio.
- Lazy load abaixo da dobra.
- Evitar autoplay em mobile quando custoso.
- Fornecer fallback estatico.

## 17. Organizacao das Animacoes GSAP

### Estrutura

```txt
motion/
  gsap.ts
  effects/
    reveal.ts
    splitText.ts
    magnetic.ts
  scroll/
    heroScroll.ts
    methodScroll.ts
    portfolioScroll.ts
  flip/
    portfolioFlip.ts
    servicesFlip.ts
    diagnosticFlip.ts
  timelines/
    heroIntro.ts
    diagnosticResult.ts
```

### Regras

- Registrar plugins em um unico ponto.
- Nunca espalhar configuracao GSAP global em varios componentes.
- Usar cleanup correto.
- Usar context/scope para evitar vazamento.
- Criar helpers reutilizaveis.
- Documentar animacoes complexas.

## 18. Organizacao dos Hooks

### Hooks Iniciais

- `useLenis`: inicializa scroll suave.
- `usePrefersReducedMotion`: acessibilidade.
- `useMediaQuery`: responsividade.
- `useScrollDirection`: navbar.
- `useGsapContext`: escopo seguro.
- `useIsMounted`: evitar hidratacao inconsistente se necessario.
- `useDiagnostic`: estado do diagnostico.
- `usePortfolioFilter`: filtros e Flip.

## 19. Organizacao dos Contexts

### Contexts Planejados

- ThemeContext: dark/light.
- MotionContext: reduced motion e disponibilidade de animacoes.
- DiagnosticContext: fluxo do diagnostico.
- AnalyticsContext: eventos de conversao.

### Regra

Nao criar contextos prematuramente. Context deve existir apenas quando props drilling ou estado global real justificarem.

## 20. Organizacao dos Providers

### Providers Iniciais

- ThemeProvider.
- LenisProvider.
- MotionProvider.
- AnalyticsProvider.

### Providers Futuros

- SupabaseProvider.
- DiagnosticProvider.
- AuthProvider se existir area de cliente.

## 21. Organizacao dos Assets

```txt
assets/
  brand/
    logo-rantech.png
    logo-mark.svg
  images/
    backgrounds/
    textures/
    people/
  mockups/
    desktop/
    mobile/
  portfolio/
    atelie-rantigueri/
    barbearia/
    restaurante/
  videos/
    hero/
    portfolio/
  icons/
```

### Regra

Assets devem ser nomeados por contexto, nao por nomes genericos como `image1.png`.

## 22. Organizacao do Portfolio

### Estrutura de Case

Cada case deve conter:

- Nome.
- Segmento.
- Tipo de projeto.
- Problema inicial.
- Solucao entregue.
- Resultado percebido.
- Tecnologias/recursos.
- Imagens desktop/mobile.
- Video curto, se existir.
- CTA relacionado.

### Filtros

- Sites.
- Landing Pages.
- Automacoes.
- IA.
- Segmento.

### Motion

- Flip para reorganizar cards.
- Modal/sheet para detalhe.
- Preview desktop/mobile com transicao suave.
- ScrollTrigger apenas para highlights.

## 23. Organizacao da IA

### Papel da IA na Plataforma

A IA deve ser apresentada como capacidade real da RanTech, nao como buzzword. Na V1, pode aparecer de forma simulada no diagnostico. Futuramente, pode ser conectada a automacoes reais.

### Areas Futuras

- Diagnostico inteligente.
- Qualificacao de lead.
- Sugestao de solucao.
- Geracao de resumo para consultor.
- Integracao com Supabase.
- Integracao com n8n.
- Preparacao da Claudete.

## 24. Organizacao do Diagnostico Inteligente

### Objetivo

Guiar o visitante por perguntas simples e entregar uma recomendacao inicial:

- Landing Page.
- Site Institucional.
- Automacao.
- Agente de IA.
- Combinacao por etapas.

### Fluxo Inicial

1. Tipo de negocio.
2. Objetivo principal.
3. Presenca digital atual.
4. Volume de contatos.
5. Gargalos de atendimento/processo.
6. Urgencia.
7. Resultado recomendado.

### Resultado

O resultado deve conter:

- Diagnostico resumido.
- Solucao sugerida.
- Por que faz sentido.
- Proximo passo recomendado.
- CTA para WhatsApp com mensagem personalizada.

### Modo Claudete Simulado

Na Sprint 5, a Claudete pode ser representada como uma assistente consultiva simulada. Ela nao deve prometer IA real se ainda nao estiver integrada.

## 25. Roadmap Futuro da Plataforma

### Fase 1: Plataforma Institucional Premium

- Home completa.
- Portfolio.
- Diagnostico simulado.
- SEO base.
- Performance forte.

### Fase 2: Diagnostico com Persistencia

- Supabase.
- Registro de leads.
- Historico de respostas.
- Notificacao para equipe.
- Dashboard interno simples.

### Fase 3: Automacoes Comerciais

- n8n.
- Follow-up automatico.
- Envio de resumo para WhatsApp/e-mail.
- CRM.
- Segmentacao por interesse.

### Fase 4: Claudete

- Agente IA treinado com playbook.
- Qualificacao de leads.
- Respostas consultivas.
- Sugestao de proposta.
- Base de conhecimento evolutiva.

### Fase 5: Area do Cliente

- Status do projeto.
- Checklist de materiais.
- Aprovações.
- Entregas.
- Suporte.
- Upsell de melhorias.

## 26. Plano de Sprints

### Sprint 1: Arquitetura do Projeto

Entregas:

- Setup React + Vite + TypeScript.
- Tailwind.
- Shadcn/UI.
- GSAP.
- Lenis.
- Tokens.
- Theme/Dark Mode.
- Estrutura inicial de pastas.

### Sprint 2: Navbar, Hero e Motion Inicial

Entregas:

- Navbar responsiva.
- Hero premium.
- Background.
- Primeiras timelines GSAP.
- Scroll inicial.
- Microinteracoes.

### Sprint 3: Storytelling, Problemas e Solucoes

Entregas:

- Secao de problema.
- Metodo RanTech.
- Solucoes por objetivo.
- Cards com Flip.
- ScrollTrigger.

### Sprint 4: Portfolio Interativo

Entregas:

- Galeria.
- Desktop/mobile preview.
- Videos.
- Cases.
- Filtros.
- Flip.

### Sprint 5: Diagnostico Inteligente

Entregas:

- Fluxo de perguntas.
- Resultado personalizado.
- CTA contextual.
- Claudete simulada.

### Sprint 6: Finalizacao

Entregas:

- Tecnologias.
- FAQ.
- Footer.
- SEO.
- Responsividade.
- Performance.
- Acessibilidade.
- Refinamentos.

## 27. Criterios de Qualidade por Sprint

Antes de considerar qualquer Sprint finalizada:

- Codigo organizado.
- Componentes reutilizaveis.
- Performance validada.
- Acessibilidade verificada.
- Responsividade testada.
- SEO adequado para a etapa.
- Animacoes suaves.
- Motion com proposito.
- Sem regressao visual.
- Sem dependencias desnecessarias.
- Sem acoplamento excessivo.
- Sem texto estourando containers.

## 28. Decisoes Tecnicas Iniciais

### React + Vite

Escolha adequada para velocidade, simplicidade e controle arquitetural. A plataforma nao precisa iniciar como framework full-stack; pode evoluir depois se houver necessidade.

### TypeScript

Obrigatorio para sustentar crescimento, diagnostico, portfolio estruturado e integracoes futuras.

### TailwindCSS

Permite consistencia de tokens e velocidade sem perder controle visual. Deve ser usado com criterio, evitando classes caoticas em componentes grandes.

### GSAP Premium

Motor principal de motion. Melhor escolha para ScrollTrigger, Flip e SplitText com controle fino.

### Lenis

Scroll suave para experiencia premium, integrado ao GSAP.

### Shadcn/UI

Base acessivel e moderna para componentes, mas visual deve ser customizado para a RanTech.

### Supabase

Nao precisa entrar na Sprint 1 de forma profunda, mas a arquitetura ja deve prever uso futuro.

## 29. Riscos Arquiteturais

- Exagerar no motion e prejudicar performance.
- Usar 3D sem necessidade.
- Misturar logica GSAP diretamente em componentes sem padrao.
- Criar visual bonito mas generico.
- Criar diagnostico sem valor consultivo real.
- Carregar videos pesados cedo demais.
- Nao separar conteudo estruturado de componentes.
- Nao preparar a plataforma para cases e automacoes futuras.

## 30. Definicao de Pronto da Sprint 0

Esta Sprint sera considerada concluida quando:

- A visao de produto estiver clara.
- A arquitetura estiver definida.
- As pastas estiverem planejadas.
- As paginas e fluxo estiverem mapeados.
- O design system estiver direcionado.
- O motion system estiver especificado.
- SEO, performance, imagens e videos tiverem estrategia.
- O diagnostico inteligente estiver planejado.
- O roadmap futuro estiver documentado.

## 31. Proxima Acao

Apos aprovacao deste documento, a proxima etapa sera a Sprint 1: criar a arquitetura do projeto, instalar dependencias, configurar React/Vite/TypeScript/Tailwind/GSAP/Lenis, estabelecer tokens, theme e estrutura inicial.

Nenhuma etapa da Sprint 1 deve comecar sem aprovacao explicita da Sprint 0.
