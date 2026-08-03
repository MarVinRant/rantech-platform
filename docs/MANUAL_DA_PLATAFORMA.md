# Manual de uso da RanTech Platform

Este manual explica a operação diária da plataforma, o tratamento dos leads e os cuidados necessários para manter o projeto seguro mesmo com o código aberto no GitHub.

## 1. Como a plataforma funciona

O visitante conhece a RanTech pela landing pública na Vercel, acessa `/diagnostico`, responde às sete perguntas e informa nome, empresa, WhatsApp e, opcionalmente, e-mail. Após o consentimento e a validação do Cloudflare Turnstile, a Edge Function confere os dados, recalcula o resultado, limita abusos e salva tudo no Supabase. Somente após a confirmação do banco o botão de WhatsApp é liberado com um código `RT-XXXXXX`.

Fluxo resumido:

1. Landing pública na Vercel.
2. Diagnóstico preenchido no navegador.
3. Turnstile e validações de segurança.
4. Edge Function `submit-diagnostic`.
5. Banco privado no Supabase.
6. WhatsApp com código do lead salvo.

## 2. Como consultar um novo lead

1. Entre no painel do Supabase com sua conta e autenticação em dois fatores.
2. Abra o projeto **Plataforma RanTech**.
3. Acesse **Table Editor**.
4. Abra `lead_overview` para uma visão consolidada ou `leads` para ver e editar o cadastro.
5. Localize o código informado pelo cliente no campo `short_code`.
6. Confira nome, empresa, telefone, objetivo, score e recomendação antes de responder.

O GitHub e a Vercel nunca devem ser usados para armazenar ou compartilhar exportações de leads.

## 3. Como acompanhar o atendimento

Na tabela `leads`, use:

- `status`: situação comercial geral (`new`, `contacted`, `qualified`, `proposal`, `won`, `lost` ou `archived`);
- `priority`: prioridade (`low`, `normal`, `high` ou `urgent`);
- `internal_notes`: observações internas sem dados desnecessários;
- `last_contacted_at`: data do último contato;
- `next_follow_up_at`: data combinada para o próximo retorno.

Na tabela `pipeline`, registre cada avanço do atendimento. As etapas disponíveis são `new`, `contacted`, `diagnosis`, `qualified`, `proposal`, `negotiation`, `won` e `lost`. Não altere respostas, scores ou recomendações: esses registros representam o diagnóstico entregue ao visitante.

## 4. Resposta pelo WhatsApp

O cliente chega com uma mensagem que contém objetivo, recomendação e código curto. Procure o código no Supabase, leia o diagnóstico e responda com contexto. Evite pedir novamente dados que já foram informados.

Horário principal: das 7h às 17h. Fora desse período, responda quando estiver disponível e informe com gentileza quando fará o retorno completo.

## 5. Solicitações de privacidade

Quando uma pessoa pedir acesso, correção, revogação ou exclusão:

1. Confirme a identidade por um canal já registrado.
2. Localize o lead pelo código, telefone ou e-mail.
3. Registre internamente a solicitação e a data.
4. Exporte apenas os dados daquela pessoa se o pedido for de acesso.
5. Para exclusão, remova o registro da tabela `leads`; as respostas, scores, recomendações e pipeline relacionados são eliminados em cascata.
6. Confirme a conclusão pelo mesmo canal.

Antes de excluir, verifique se existe obrigação legal ou relação contratual que exija retenção. Em dúvida, faça a análise antes da ação irreversível.

## 6. Publicação e atualização

O repositório público contém o código e a documentação. A branch `main` gera a versão pública na Vercel. Antes de publicar uma mudança:

1. Revise se nenhum `.env`, token, exportação ou dado de cliente entrou no commit.
2. Execute testes, lint, build e verificação de formatação.
3. Use um preview da Vercel para validar Home, Diagnóstico e Privacidade.
4. Teste uma submissão com dados fictícios e confirme o código no Supabase.
5. Só então promova a versão para produção.

As dependências têm versões fixas e o Dependabot propõe atualizações controladas. Não aceite uma atualização sem os testes automáticos e uma verificação do preview.

## 7. Variáveis e segredos

Valores públicos usados pela Vercel:

- `VITE_SITE_URL`;
- `VITE_SUPABASE_URL`;
- `VITE_SUPABASE_ANON_KEY` ou chave publicável equivalente;
- `VITE_TURNSTILE_SITE_KEY`.

Segredos exclusivos da Edge Function no Supabase:

- `TURNSTILE_SECRET_KEY`;
- `TURNSTILE_EXPECTED_HOSTNAME`;
- `ALLOWED_ORIGINS`;
- `RATE_LIMIT_SALT`;
- `SUPABASE_SERVICE_ROLE_KEY`, fornecida pelo próprio ambiente Supabase.

Segredos nunca recebem o prefixo `VITE_` e nunca são copiados para o GitHub, para mensagens ou para imagens públicas.

## 8. Rotina de segurança

Semanalmente:

- revisar leads novos e tentativas anormais;
- verificar falhas da Edge Function;
- conferir alertas do GitHub e pull requests do Dependabot.

Mensalmente:

- executar os advisors de segurança e desempenho do Supabase;
- revisar membros com acesso ao GitHub, Vercel, Supabase e Cloudflare;
- confirmar autenticação em dois fatores em todas as contas;
- testar diagnóstico, persistência e WhatsApp em produção;
- revisar leads antigos conforme a regra de retenção.

## 9. Se algo der errado

- Site fora do ar: consulte o status do deploy e os logs da Vercel.
- Diagnóstico não salva: verifique logs da Edge Function, Turnstile, `ALLOWED_ORIGINS` e os segredos.
- Aumento de spam: confira rate limit e Turnstile antes de aumentar bloqueios.
- Suspeita de chave vazada: revogue e rotacione imediatamente, faça novo deploy e revise logs.
- Suspeita de dados expostos: limite o acesso, preserve evidências, avalie o alcance e siga o plano de resposta descrito em `SECURITY.md`.

## 10. Limite da versão atual

A operação administrativa ainda ocorre no painel protegido do Supabase. Um painel próprio com login, permissões, filtros e auditoria pode ser adicionado na próxima evolução, sem abrir as tabelas ao público. Até lá, não compartilhe acesso ao Supabase com terceiros; crie usuários individuais e conceda somente o necessário.
