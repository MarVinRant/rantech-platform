create extension if not exists pgcrypto with schema extensions;

create type public.lead_status as enum ('new', 'contacted', 'qualified', 'proposal', 'won', 'lost', 'archived');
create type public.lead_priority as enum ('low', 'normal', 'high', 'urgent');
create type public.pipeline_stage as enum ('new', 'contacted', 'diagnosis', 'qualified', 'proposal', 'negotiation', 'won', 'lost');

create table public.leads (
  id uuid primary key default gen_random_uuid(), short_code text not null unique,
  created_at timestamptz not null default now(), updated_at timestamptz not null default now(),
  name text not null check (char_length(name) between 2 and 120),
  company text not null check (char_length(company) between 2 and 160),
  email text, phone text not null check (char_length(phone) between 10 and 20),
  segment text not null, objective text not null, source text not null default 'diagnostic',
  status public.lead_status not null default 'new', priority public.lead_priority not null default 'normal',
  internal_notes text, next_follow_up_at timestamptz, last_contacted_at timestamptz,
  utm_source text, utm_medium text, utm_campaign text, utm_content text,
  landing_path text, referrer text, consent_version text not null, consent_at timestamptz not null,
  idempotency_key uuid not null unique
);

create table public.diagnostic_responses (
  id uuid primary key default gen_random_uuid(), lead_id uuid not null references public.leads(id) on delete cascade,
  question text not null, answer jsonb not null, created_at timestamptz not null default now(), unique (lead_id, question)
);

create table public.diagnostic_scores (
  id uuid primary key default gen_random_uuid(), lead_id uuid not null unique references public.leads(id) on delete cascade,
  presence smallint not null check (presence between 0 and 100), trust smallint not null check (trust between 0 and 100),
  acquisition smallint not null check (acquisition between 0 and 100), communication smallint not null check (communication between 0 and 100),
  journey smallint not null check (journey between 0 and 100), efficiency smallint not null check (efficiency between 0 and 100),
  overall_score smallint not null check (overall_score between 0 and 100), band text not null,
  scoring_version text not null, rules_version text not null, created_at timestamptz not null default now()
);

create table public.recommendations (
  id uuid primary key default gen_random_uuid(), lead_id uuid not null references public.leads(id) on delete cascade,
  rank smallint not null check (rank between 1 and 3), recommended_solution text not null,
  justification text not null, benefit text not null, score smallint not null check (score between 0 and 100),
  rules_version text not null, created_at timestamptz not null default now(), unique (lead_id, rank)
);

create table public.pipeline (
  id uuid primary key default gen_random_uuid(), lead_id uuid not null references public.leads(id) on delete cascade,
  stage public.pipeline_stage not null, observations text, created_at timestamptz not null default now(), updated_at timestamptz not null default now()
);

create table public.submission_rate_limits (
  id bigint generated always as identity primary key, fingerprint text not null, attempted_at timestamptz not null default now()
);

create index leads_created_at_idx on public.leads (created_at desc);
create index leads_status_idx on public.leads (status, created_at desc);
create index responses_lead_id_idx on public.diagnostic_responses (lead_id);
create index recommendations_lead_id_idx on public.recommendations (lead_id);
create index pipeline_lead_id_idx on public.pipeline (lead_id, updated_at desc);
create index rate_limits_fingerprint_idx on public.submission_rate_limits (fingerprint, attempted_at desc);

create or replace function public.set_updated_at() returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;
create trigger leads_set_updated_at before update on public.leads for each row execute function public.set_updated_at();
create trigger pipeline_set_updated_at before update on public.pipeline for each row execute function public.set_updated_at();
