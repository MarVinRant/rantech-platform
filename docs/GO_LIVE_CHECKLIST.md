# Checklist de go-live da RanTech V1

## Contas e dados necessários

- [ ] Criar ou selecionar o projeto Supabase e informar o `project ref`.
- [ ] Aplicar as três migrations em ambiente de teste.
- [ ] Implantar a Edge Function `submit-diagnostic`.
- [ ] Configurar secrets da função: `TURNSTILE_SECRET_KEY`, `ALLOWED_ORIGINS` e `RATE_LIMIT_SALT`.
- [ ] Criar o widget Cloudflare Turnstile e informar site key + secret separadamente.
- [ ] Configurar na Vercel `VITE_SITE_URL`, `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY` e `VITE_TURNSTILE_SITE_KEY`.
- [ ] Confirmar a URL final do preview e adicioná-la a `ALLOWED_ORIGINS`.
- [ ] Validar o envio real ponta a ponta e conferir `lead_overview` no Supabase.
- [x] Informar os repositórios/deploys dos cases e confirmar autorização de publicação.
- [x] Confirmar os dados da controladora pessoa física e validar a política de privacidade.
- [x] Manter GA4 e Meta Pixel desativados no lançamento; apenas a camada interna de eventos existe.

## Testes antes de promover para produção

- [ ] Navegação direta em `/`, `/diagnostico` e `/privacidade`.
- [ ] Diagnóstico em celular e desktop, incluindo seleções exclusivas e limite de 3 respostas.
- [ ] Consentimento obrigatório, honeypot, Turnstile, rate limit e idempotência.
- [ ] Falha de rede com mensagem clara, nova tentativa e fallback consciente para WhatsApp.
- [ ] Mensagem do WhatsApp com objetivo, recomendação e código `RT-XXXXXX`.
- [ ] Favicon, social card, canonical e dados estruturados com a URL final.
- [ ] Lighthouse e inspeção visual manual nas larguras 375, 768, 1024 e 1440 px.

## Limites desta entrega local

Nenhuma alteração foi feita em Supabase remoto, Vercel, Hostinger, DNS, analytics ou serviços externos. A publicação deve ocorrer somente após aprovação e validação do preview.
