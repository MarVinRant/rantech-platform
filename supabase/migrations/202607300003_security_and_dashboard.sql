alter table public.leads enable row level security;
alter table public.diagnostic_responses enable row level security;
alter table public.diagnostic_scores enable row level security;
alter table public.recommendations enable row level security;
alter table public.pipeline enable row level security;
alter table public.submission_rate_limits enable row level security;

revoke all on table public.leads from anon, authenticated;
revoke all on table public.diagnostic_responses from anon, authenticated;
revoke all on table public.diagnostic_scores from anon, authenticated;
revoke all on table public.recommendations from anon, authenticated;
revoke all on table public.pipeline from anon, authenticated;
revoke all on table public.submission_rate_limits from anon, authenticated;

create or replace view public.lead_overview with (security_invoker = true) as
select l.id, l.short_code, l.created_at, l.name, l.company, l.email, l.phone, l.segment, l.objective,
  l.source, l.status, l.priority, l.internal_notes, l.next_follow_up_at, l.last_contacted_at,
  s.overall_score, s.band, r.recommended_solution as primary_recommendation, p.stage as latest_pipeline_stage
from public.leads l
left join public.diagnostic_scores s on s.lead_id = l.id
left join public.recommendations r on r.lead_id = l.id and r.rank = 1
left join lateral (select stage from public.pipeline where lead_id = l.id order by updated_at desc limit 1) p on true;
revoke all on public.lead_overview from anon, authenticated;
