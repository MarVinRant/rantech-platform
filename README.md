# RanTech Platform

Plataforma institucional e motor de diagnóstico digital da **RanTech**, uma empresa brasileira em fase de fundação que transforma presença digital, aquisição e operação em soluções web objetivas para pequenos negócios.

Este repositório registra um momento importante da empresa: a evolução de uma landing page institucional para uma plataforma capaz de captar, diagnosticar e organizar oportunidades comerciais com segurança.

## Visão do produto

A experiência foi desenhada para responder três perguntas de forma simples:

1. O que a RanTech resolve?
2. Como a tecnologia pode melhorar o negócio do visitante?
3. Qual é o próximo passo mais adequado para esse potencial cliente?

O fluxo combina conteúdo institucional, portfólio real, um diagnóstico interativo de sete perguntas e recomendações calculadas por um motor determinístico. Após o consentimento, o lead e o resultado são armazenados no Supabase antes da continuidade pelo WhatsApp.

## Estado atual

**Versão funcional em lançamento.** A fundação técnica está concluída e preparada para publicação na Vercel.

- Home responsiva com identidade visual RanTech V2.
- Rotas funcionais para Home, Diagnóstico e Privacidade.
- Portfólio com projetos e ferramentas internas autorizadas.
- Diagnóstico com pontuação por pilares e recomendações personalizadas.
- Captura de leads, respostas, scores, recomendações e pipeline no Supabase.
- Proteção com Cloudflare Turnstile, honeypot, rate limit e validação de origem.
- Continuidade comercial pelo WhatsApp com código curto do atendimento.
- Camada de eventos preparada para analytics, mantida sem provedores externos no lançamento.

## Destaques para avaliação técnica

### Arquitetura orientada a domínio

O código separa conteúdo, apresentação, regras do diagnóstico, integrações e persistência. O Growth Engine é compartilhado pelo frontend e pela Edge Function, mas o resultado definitivo é recalculado no servidor para impedir manipulação do navegador.

### Persistência segura

As gravações são atômicas e idempotentes. O banco utiliza Row Level Security com acesso público fechado; o cliente não possui permissão direta para consultar ou escrever leads. A entrada pública passa por uma Edge Function com validação própria.

O código pode permanecer público para portfólio e avaliação técnica sem tornar pública a operação: dados reais vivem somente no projeto privado do Supabase, segredos ficam nos ambientes protegidos e o navegador recebe apenas configurações publicáveis. Consulte a [política de segurança](SECURITY.md) e o [manual da plataforma](docs/MANUAL_DA_PLATAFORMA.md).

### Segurança em camadas

- Cloudflare Turnstile validado no servidor por ação, domínio e IP.
- Origens permitidas configuradas explicitamente.
- Limite de tentativas com fingerprint anonimizado e salt secreto.
- Honeypot e tempo mínimo de preenchimento contra submissões automatizadas.
- Chaves administrativas restritas ao ambiente do Supabase.
- Consentimento e atribuição registrados junto ao lead.

### Qualidade e acessibilidade

- TypeScript em modo estrito.
- Componentes semânticos e navegação por teclado.
- Respeito a `prefers-reduced-motion`.
- Tema claro/escuro persistente.
- SEO, Open Graph, sitemap, robots e dados estruturados.
- Testes automatizados do motor de diagnóstico.
- Build, lint e validações de produção integrados ao fluxo de entrega.

## Stack

| Camada | Tecnologias |
| --- | --- |
| Interface | React, TypeScript, Vite |
| Design | Tailwind CSS, Design Tokens, Lucide |
| Movimento | GSAP, Lenis |
| Backend | Supabase Postgres, Edge Functions |
| Segurança | RLS, Cloudflare Turnstile, rate limiting |
| Hospedagem | Vercel |
| Qualidade | Vitest, ESLint, Prettier |

## Estrutura principal

```text
src/
├── app/                 # composição e rotas
├── components/          # UI, layout e segurança
├── content/             # conteúdo institucional e portfólio
├── pages/               # Home, Diagnóstico e Privacidade
├── services/            # Supabase, analytics, portfólio e WhatsApp
├── styles/              # tokens e estilos globais
└── types/               # contratos TypeScript

supabase/
├── migrations/          # schema, funções, RLS e hardening
└── functions/           # endpoint público do diagnóstico
```

## Executando localmente

### Requisitos

- Node.js 20 ou superior.
- npm 10 ou superior.
- Um projeto Supabase para testar persistência real.
- Um widget Cloudflare Turnstile para testar o fluxo protegido.

### Instalação

```bash
npm install
cp .env.example .env.local
npm run dev
```

No Windows PowerShell, substitua o comando de cópia por:

```powershell
Copy-Item .env.example .env.local
```

Variáveis utilizadas pelo frontend:

```dotenv
VITE_SITE_URL=http://localhost:5173
VITE_SUPABASE_URL=
VITE_SUPABASE_ANON_KEY=
VITE_TURNSTILE_SITE_KEY=
VITE_GA_MEASUREMENT_ID=
VITE_META_PIXEL_ID=
```

Somente valores públicos pertencem às variáveis `VITE_*`. Segredos do Turnstile, salt de rate limit e chaves administrativas devem permanecer nas configurações protegidas do Supabase.

## Comandos de qualidade

```bash
npm test
npm run lint
npm run build
npm run format:check
```

## Modelo de dados

O backend registra:

- `leads`: dados comerciais, origem, consentimento, status e prioridade;
- `diagnostic_responses`: respostas normalizadas do diagnóstico;
- `diagnostic_scores`: pontuação geral e por pilar;
- `recommendations`: soluções recomendadas com justificativa e score;
- `pipeline`: histórico de evolução comercial;
- `submission_rate_limits`: controle técnico de abuso.

A view `lead_overview` oferece uma leitura operacional consolidada para a evolução do CRM, n8n e futuras automações.

## Decisões de produto

- O WhatsApp é o canal de continuidade no lançamento rápido.
- A camada de analytics está pronta, mas GA4 e Meta Pixel permanecem desligados até aprovação específica.
- O Supabase funciona inicialmente como base operacional de leads, evitando introduzir um CRM complexo cedo demais.
- A arquitetura mantém pontos claros de extensão para n8n, CRM, notificações e novos canais.

## Próximos passos

- Concluir monitoramento e validação Lighthouse no ambiente público.
- Evoluir a visualização operacional de leads para um painel autenticado.
- Integrar n8n e automações de follow-up.
- Adicionar novos cases conforme projetos em evolução forem publicados.
- Avaliar prerenderização/SSR conforme a estratégia de conteúdo e SEO crescer.

## Sobre a RanTech

A RanTech está construindo sua operação a partir de projetos reais, aprendizado rápido e uma base técnica sustentável. Este repositório demonstra tanto o produto entregue quanto a forma de trabalhar: decisões explícitas, design consistente, segurança proporcional ao risco e espaço para evolução sem reescrever toda a plataforma.

Para recrutadores e parceiros técnicos, o projeto representa experiência prática em arquitetura frontend, modelagem Postgres, segurança de APIs públicas, design systems, experiência de conversão e entrega orientada a produto.

## Autoria e uso

Desenvolvido pela RanTech. O código está disponibilizado para apresentação técnica e evolução do produto; sua publicação não implica licença de uso ou redistribuição.
