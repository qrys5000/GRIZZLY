create table if not exists public.grizzly07 (
 owner uuid primary key references auth.users(id) on delete cascade,
 revision integer not null check (revision>0),
 payload jsonb not null check (jsonb_typeof(payload)='object')
);
alter table public.grizzly07 enable row level security;
revoke all on public.grizzly07 from anon, authenticated;
grant select,insert,update on public.grizzly07 to authenticated;
drop policy if exists own07 on public.grizzly07;
create policy own07 on public.grizzly07 for all to authenticated
 using (owner=(select auth.uid())) with check (owner=(select auth.uid()));
create table if not exists public.grizzly_limits07(period text primary key, calls integer not null);
alter table public.grizzly_limits07 enable row level security;
revoke all on public.grizzly_limits07 from anon,authenticated;
create or replace function public.grizzly_reserve07() returns boolean language plpgsql security definer set search_path='' as $$
begin
 insert into public.grizzly_limits07 as t values(to_char(now() at time zone 'Europe/Warsaw','YYYY-MM'),1)
 on conflict(period) do update set calls=t.calls+1 where t.calls<60;
 return found;
end $$;
revoke all on function public.grizzly_reserve07() from public, anon, authenticated;
grant execute on function public.grizzly_reserve07() to service_role;
