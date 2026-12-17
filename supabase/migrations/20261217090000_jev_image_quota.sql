-- Jev 이미지 테스트 사이트의 호출 횟수 제한. 사진은 저장하지 않는다.
create table if not exists public.jev_image_quota (
  bucket text not null,
  window_start timestamptz not null,
  hits integer not null default 0,
  primary key (bucket, window_start)
);
alter table public.jev_image_quota enable row level security;
revoke all on public.jev_image_quota from anon, authenticated;

create or replace function public.jev_image_take_quota(
  p_ip_hash text, p_ip_hourly integer, p_daily integer
) returns text
language plpgsql security definer set search_path = '' as $$
declare
  v_hour timestamptz := date_trunc('hour', now());
  v_day timestamptz := date_trunc('day', now() at time zone 'Asia/Seoul') at time zone 'Asia/Seoul';
  v_hits integer;
begin
  delete from public.jev_image_quota where window_start < now() - interval '2 days';

  insert into public.jev_image_quota as q values ('ip:' || p_ip_hash, v_hour, 1)
  on conflict (bucket, window_start) do update set hits = q.hits + 1
  returning hits into v_hits;
  if v_hits > p_ip_hourly then return 'ip'; end if;

  insert into public.jev_image_quota as q values ('all', v_day, 1)
  on conflict (bucket, window_start) do update set hits = q.hits + 1
  returning hits into v_hits;
  if v_hits > p_daily then return 'daily'; end if;

  return 'ok';
end $$;
revoke execute on function public.jev_image_take_quota(text, integer, integer) from public, anon, authenticated;
grant execute on function public.jev_image_take_quota(text, integer, integer) to service_role;
