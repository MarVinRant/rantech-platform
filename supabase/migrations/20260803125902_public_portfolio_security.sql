-- Mantém o código público sem expor a operação: nenhum cliente web acessa
-- diretamente dados de leads. A Edge Function usa service_role só no servidor.

revoke create on schema public from public;

alter default privileges for role postgres in schema public
  revoke select, insert, update, delete, truncate, references, trigger
  on tables from anon, authenticated, service_role;
alter default privileges for role postgres in schema public
  revoke usage, select, update on sequences from anon, authenticated, service_role;
alter default privileges for role postgres in schema public
  revoke execute on functions from public, anon, authenticated, service_role;

revoke all on all tables in schema public from anon, authenticated;
revoke all on all sequences in schema public from anon, authenticated;
revoke all on all functions in schema public from public, anon, authenticated;

grant select, insert, update, delete on table
  public.leads,
  public.diagnostic_responses,
  public.diagnostic_scores,
  public.recommendations,
  public.pipeline,
  public.submission_rate_limits
to service_role;
grant usage, select on all sequences in schema public to service_role;

grant execute on function public.check_submission_rate_limit(text, integer, integer)
  to service_role;
grant execute on function public.submit_diagnostic(jsonb) to service_role;

alter table public.leads force row level security;
alter table public.diagnostic_responses force row level security;
alter table public.diagnostic_scores force row level security;
alter table public.recommendations force row level security;
alter table public.pipeline force row level security;
alter table public.submission_rate_limits force row level security;

comment on schema public is
  'Schema operacional privado: acesso público bloqueado; escrita somente pela Edge Function.';
