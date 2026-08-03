# Segurança da RanTech Platform

## Modelo de proteção

Este repositório pode ser público porque contém somente código, migrations, documentação e exemplos de configuração. Dados de clientes e segredos operacionais não pertencem ao GitHub.

- A landing pública é hospedada na Vercel.
- O navegador conhece somente a URL e a chave publicável do Supabase.
- Tabelas operacionais possuem RLS forçado e não concedem acesso a `anon` ou `authenticated`.
- A criação de leads ocorre exclusivamente pela Edge Function `submit-diagnostic`.
- A chave `service_role`, o segredo do Turnstile e o salt do rate limit existem somente no ambiente protegido do Supabase.
- Turnstile, origem permitida, honeypot, tempo mínimo, validação estrita, limite de tamanho, rate limit e idempotência protegem a entrada pública.

## O que nunca deve ser publicado

- arquivos `.env` reais;
- chaves `service_role`, `sb_secret_*`, tokens pessoais ou senhas;
- exportações, prints ou backups com dados de leads;
- logs contendo nome, e-mail, telefone ou payloads completos;
- arquivos de configuração baixados de serviços externos que contenham credenciais.

## Relato responsável

Não publique detalhes de uma vulnerabilidade em uma issue. Envie o relato de forma privada pelo canal de contato indicado no site, incluindo impacto, passos mínimos para reprodução e evidências sem dados pessoais reais.

## Resposta a incidente

Em caso de suspeita de exposição: interromper a função afetada, revogar e rotacionar a credencial, revisar logs, corrigir a origem, redeployar, validar os advisors do Supabase e documentar o incidente. Se houver dados pessoais envolvidos, avaliar as providências aplicáveis conforme a LGPD.
