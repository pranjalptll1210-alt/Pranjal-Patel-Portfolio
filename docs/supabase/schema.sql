-- Draft, not applied. Review in staging; no anonymous access or client writes.
begin;
create table public.portfolio_owners (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.portfolio_owners enable row level security;
revoke all on public.portfolio_owners from anon, authenticated;
grant select on public.portfolio_owners to authenticated;
create policy owner_reads_own_membership on public.portfolio_owners
  for select to authenticated using (user_id = (select auth.uid()));

create table public.portfolio_scores (
  id uuid primary key default gen_random_uuid(),
  nickname text not null check (char_length(nickname) between 1 and 24),
  score integer not null check (score between 0 and 1000000),
  submitted_at timestamptz not null default now(),
  consent_at timestamptz not null,
  approved boolean not null default false,
  run_token_hash text not null unique,
  protocol_version integer not null check (protocol_version > 0)
);
alter table public.portfolio_scores enable row level security;
revoke all on public.portfolio_scores from anon, authenticated;
grant select on public.portfolio_scores to authenticated;
create policy owner_reads_scores on public.portfolio_scores
  for select to authenticated using (
    exists (select 1 from public.portfolio_owners where user_id = (select auth.uid()))
  );
create index scores_rank on public.portfolio_scores (score desc) where approved;

create table public.portfolio_daily_counts (
  day date not null,
  event text not null check (event in ('visit','project-view','resume-click','theme','game-played')),
  dimension text not null default '' check (dimension in ('','it-asset-tracker','offhour','thrill-pass','njit-campus-needs','baketrack','uniwell','default','chrome','creative','graphic')),
  count bigint not null default 0 check (count >= 0),
  primary key (day,event,dimension)
);
alter table public.portfolio_daily_counts enable row level security;
revoke all on public.portfolio_daily_counts from anon, authenticated;
grant select on public.portfolio_daily_counts to authenticated;
create policy owner_reads_counts on public.portfolio_daily_counts
  for select to authenticated using (
    exists (select 1 from public.portfolio_owners where user_id = (select auth.uid()))
  );
-- No INSERT, UPDATE or DELETE policies: all browser mutations are denied.
-- The future server must validate replay/consent, authorize and rate-limit writes.
-- Never grant direct anonymous leaderboard reads to this full table.
commit;
