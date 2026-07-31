# RanTech Design System v1.0

> Base visual extraída da Build 1 da plataforma RanTech. Este arquivo está pronto para ser movido para `05 - Design System/RanTech Design System v1.0.md` no RanTech OS.

## Escopo e status

Esta é a referência de foundations, componentes e regras visuais já implementadas no site. Ela não cria identidade nova: consolida o padrão validado. A plataforma opera em tema claro e escuro, com o tema escuro como contexto mais característico da marca.

## Foundations

### Cor

As cores são semânticas e devem ser consumidas pelos tokens, nunca por valores hex avulsos em novos materiais digitais.

| Papel | Light | Dark | Uso |
| --- | --- | --- | --- |
| Fundo | azul muito claro | azul-marinho profundo | base de página |
| Surface | branco | azul-marinho elevado | cards, campos e superfícies |
| Texto principal | azul-marinho | off-white quente | conteúdo de maior contraste |
| Primary | azul-marinho RanTech | azul claro de alto contraste | ações e leitura primária |
| Accent / Brand | dourado RanTech | dourado claro | ênfase, detalhes premium e marca |
| Info | azul | azul claro | informação de apoio |
| Success | verde | verde claro | confirmação e sucesso |
| Warning | âmbar | âmbar claro | aviso |

Valores-base atuais:

- Fundo dark: `hsl(214 72% 7%)`; foreground dark: `hsl(42 35% 94%)`.
- Fundo light: `hsl(210 64% 98%)`; foreground light: `hsl(216 56% 12%)`.
- Azul principal: `hsl(214 78% 17%)` no tema claro.
- Dourado de marca: `hsl(39 53% 51%)` no tema claro e `hsl(39 60% 58%)` no dark.

Regras:

- Use azul como cor estrutural e dourado somente para destaque intencional; não competir com múltiplos destaques na mesma área.
- Em uma composição, use no máximo um acento de marca além de cores semânticas de feedback.
- Estados de sucesso, alerta e informação são funcionais; não devem assumir papel decorativo.
- Preserve contraste WCAG AA: texto e controles devem usar as combinações semânticas já previstas nos tokens.

### Tipografia

A escolha final confirmada é **Inter** para títulos e textos corridos.

- Títulos: `Inter, system-ui, sans-serif`.
- Textos: `Inter, system-ui, sans-serif`.
- Monoespaçada de apoio técnico: `JetBrains Mono`, com fallback de sistema.
- Pesos utilizados: 400 (texto), 500 (rótulos, navegação e ações), 600 (títulos, CTAs e ênfases).

Hierarquia implementada: display, H1, H2, H3 e H4. O tamanho visual é separado da tag semântica; em conteúdo novo, deve haver apenas um H1 por página e os níveis seguintes devem acompanhar a estrutura do documento.

### Espaçamento e layout

Escala base: 4, 8, 12, 16, 24, 32, 48 e 64 px (tokens `space-1` a `space-16`).

- Gutter de página: `clamp(1rem, 3vw, 2rem)`.
- Espaço de seção: `clamp(4.5rem, 10vw, 8rem)`.
- Gap de grade: `clamp(1rem, 2vw, 1.5rem)`.
- Container de conteúdo: 72rem (1152px).
- Container amplo: 87.5rem (1400px).

Breakpoints: `sm` 640px, `tablet/md` 768px, `desktop/lg` 1024px, `xl` 1280px e `wide` 1440px. Grades usam uma coluna no mobile e aumentam progressivamente sem esconder conteúdo.

### Radius e sombras

- Controle: 8px.
- Card: 14px.
- Surface: 20px.
- Modal: 24px.
- Sombras: `soft`, `raised`, `glow` e `focus`, sempre discretas e com função de hierarquia ou foco.

### Movimento

Movimento deve explicar hierarquia e continuidade, nunca decorar sem propósito.

- Durações: rápida 160ms, base 280ms, lenta 640ms.
- Propriedades preferidas: `transform` e `opacity`.
- Permitido: hover/focus sutil, reveals de conteúdo, stagger discreto e progressão curta de timeline.
- Evitar: loops infinitos, parallax intenso, pinning desnecessário, partículas e movimentos dramáticos.
- A redução de movimento do sistema (`prefers-reduced-motion`) é obrigatória: o conteúdo permanece totalmente utilizável sem animação.

## Brand assets

### Estado do repositório

- `src/assets/brand`: sem logo oficial; contém somente `.gitkeep`.
- `src/assets/icons`: sem ícones oficiais; contém somente `.gitkeep`.
- `public/favicon.svg`: símbolo RanTech atual — monograma "R" dourado sobre fundo azul-marinho.
- `public/social-card.svg`: atualmente uma cópia 64×64 do favicon. É provisório e não serve como social card final.

### Hierarquia recomendada

Quando os arquivos oficiais forem disponibilizados, registrar e usar:

1. Logo horizontal para cabeçalhos, propostas e assinaturas.
2. Logo principal para composições institucionais.
3. Símbolo/monograma para favicon, avatar e espaços reduzidos.
4. Versões claras para fundos escuros e versões escuras para fundos claros.

Não distorcer, recolorir livremente, aplicar sombras não previstas, reduzir além da legibilidade ou usar o símbolo como textura repetida. Os assets ausentes são uma pendência de marca, não devem ser improvisados.

## Componentes oficiais

| Componente | Responsabilidade | Variantes ou capacidades |
| --- | --- | --- |
| Button | Ação principal, secundária ou contextual | primary, secondary, outline, ghost, WhatsApp, diagnóstico; sm/md/lg/icon; loading |
| Card | Agrupa conteúdo em superfície coerente | default, interactive, glass, metric, case, service; padding responsivo |
| Badge | Rótulo curto de estado/categoria | neutral, premium, live, recommended |
| Container | Limita largura e aplica gutters | content, wide, full |
| Section | Cria ritmo vertical semântico | none, sm, md, lg |
| Grid | Organiza itens repetíveis | 1–4 colunas responsivas |
| Heading | Aplica hierarquia visual preservando semântica | display, h1, h2, h3, h4; tag semântica configurável |
| Input | Campo de texto acessível | label, descrição, erro, sucesso, disabled e ARIA |
| Textarea | Campo multilinha acessível | label, descrição, erro, sucesso, disabled e ARIA |
| Accordion | Disclosure de perguntas e respostas | single/multiple; controlado ou não; teclado e ARIA |
| Modal | Diálogo controlado | foco contido, Escape, clique externo e retorno de foco |
| Tabs | Alterna painéis correlacionados | controlado ou não; setas, Home e End |
| Navbar / Header | Navegação global e CTA | sticky, desktop/mobile, estado ativo e menu acessível |
| Footer | Navegação e informações institucionais | links, contato, redes, CTA secundário e copyright |
| Logo | Representação textual/simbólica no produto | preparado para tema claro/escuro; substituir por asset oficial quando disponibilizado |

## Regras de uso visual

- Priorize respiro, alinhamento em container e leitura em blocos curtos.
- Títulos em peso 600; corpo em 400; labels e CTAs entre 500 e 600.
- Ícones devem ser lineares, simples e subordinados ao texto; preservar área de toque e rótulo acessível quando o ícone estiver sozinho.
- Imagens futuras devem ter propósito, dimensões definidas e alternativa textual adequada. Não usar mockups ou fotos genéricas para simular cases reais.
- CTAs devem expressar uma única ação clara; a versão primary é reservada para a prioridade principal da área.
- Estados de hover e foco precisam manter o mesmo significado do estado padrão; foco visível nunca pode ser removido.

## Arquivos de referência

- `styles/tokens.css`: tokens de cor, tipografia, espaço, radius, sombra, containers e motion.
- `styles/globals.css`: base global, foco, tipografia e utilitários estruturais.
- `config/animations.ts`: padrões de motion.
- `motion/`: integrações GSAP e regras de motion da Home.
- `config/navigation.ts`: navegação centralizada.
- `components/ui/README.md`: documentação curta de implementação dos componentes.

## Pendências para fechar a versão de marca

1. Adicionar logo principal, horizontal, reduzido, avatar e variantes claro/escuro em `assets/brand`.
2. Adicionar biblioteca oficial de ícones em `assets/icons`, caso a marca precise de símbolos proprietários.
3. Produzir social card real em proporção de compartilhamento (não usar o SVG 64×64 atual).
4. Validar licenciamento e origem do arquivo da fonte Inter para materiais fora da web.
5. Após aprovação da marca, espelhar os tokens em Figma, apresentações, propostas e templates sociais.
