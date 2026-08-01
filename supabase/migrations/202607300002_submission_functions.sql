create or replace function public.check_submission_rate_limit(p_fingerprint text, p_limit integer default 5, p_window_minutes integer default 60)
returns boolean language plpgsql security definer set search_path = public as $$
declare recent_attempts integer;
begin
  delete from public.submission_rate_limits where attempted_at < now() - interval '24 hours';
  select count(*) into recent_attempts from public.submission_rate_limits
  where fingerprint = p_fingerprint and attempted_at >= now() - make_interval(mins => p_window_minutes);
  if recent_attempts >= p_limit then return false; end if;
  insert into public.submission_rate_limits (fingerprint) values (p_fingerprint);
  return true;
end;
$$;

create or replace function public.submit_diagnostic(p_payload jsonb)
returns table (lead_id uuid, short_code text)
language plpgsql security definer set search_path = public, extensions as $$
declare v_lead_id uuid; v_short_code text; v_item jsonb; v_rank integer := 0;
begin
  select id, leads.short_code into v_lead_id, v_short_code from public.leads
  where idempotency_key = (p_payload->>'idempotencyKey')::uuid;
  if v_lead_id is not null then return query select v_lead_id, v_short_code; return; end if;

  v_short_code := 'RT-' || upper(substr(encode(gen_random_bytes(4), 'hex'), 1, 6));
  insert into public.leads (short_code, name, company, email, phone, segment, objective, source,
    utm_source, utm_medium, utm_campaign, utm_content, landing_path, referrer, consent_version, consent_at, idempotency_key)
  values (v_short_code, trim(p_payload#>>'{lead,name}'), trim(p_payload#>>'{lead,company}'), nullif(trim(p_payload#>>'{lead,email}'), ''),
    regexp_replace(p_payload#>>'{lead,phone}', '\D', '', 'g'), p_payload#>>'{answers,segment,0}', p_payload#>>'{answers,objective,0}',
    coalesce(p_payload#>>'{attribution,source}', 'diagnostic'), p_payload#>>'{attribution,utm,source}', p_payload#>>'{attribution,utm,medium}',
    p_payload#>>'{attribution,utm,campaign}', p_payload#>>'{attribution,utm,content}', p_payload#>>'{attribution,landingPath}',
    p_payload#>>'{attribution,referrer}', '2026-07-30-v1', now(), (p_payload->>'idempotencyKey')::uuid)
  returning id into v_lead_id;

  insert into public.diagnostic_responses (lead_id, question, answer)
  select v_lead_id, key, value from jsonb_each(p_payload->'answers');
  insert into public.diagnostic_scores (lead_id, presence, trust, acquisition, communication, journey, efficiency,
    overall_score, band, scoring_version, rules_version)
  values (v_lead_id, (p_payload#>>'{result,pillarScores,presence}')::smallint, (p_payload#>>'{result,pillarScores,trust}')::smallint,
    (p_payload#>>'{result,pillarScores,acquisition}')::smallint, (p_payload#>>'{result,pillarScores,communication}')::smallint,
    (p_payload#>>'{result,pillarScores,journey}')::smallint, (p_payload#>>'{result,pillarScores,efficiency}')::smallint,
    (p_payload#>>'{result,overallScore}')::smallint, p_payload#>>'{result,band}', p_payload#>>'{result,scoringVersion}', p_payload#>>'{result,rulesVersion}');

  for v_item in select * from jsonb_array_elements(p_payload#>'{result,recommendations}') loop
    v_rank := v_rank + 1;
    insert into public.recommendations (lead_id, rank, recommended_solution, justification, benefit, score, rules_version)
    values (v_lead_id, v_rank, v_item->>'title', v_item->>'justification', v_item->>'benefit',
      (v_item->>'score')::smallint, p_payload#>>'{result,rulesVersion}');
  end loop;
  insert into public.pipeline (lead_id, stage, observations) values (v_lead_id, 'new', 'Lead criado pelo Diagnóstico de Crescimento RanTech.');
  return query select v_lead_id, v_short_code;
end;
$$;

revoke all on function public.check_submission_rate_limit(text, integer, integer) from public, anon, authenticated;
revoke all on function public.submit_diagnostic(jsonb) from public, anon, authenticated;
grant execute on function public.check_submission_rate_limit(text, integer, integer) to service_role;
grant execute on function public.submit_diagnostic(jsonb) to service_role;
