-- Run once in your own Supabase SQL editor. This stores one snapshot per user.
-- No anonymous access and no service-role key in the browser.
create table if not exists public.daily365_snapshots (
  user_id uuid primary key references auth.users(id) on delete cascade,
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) <= 6000000),
  revision integer not null default 1 check (revision > 0),
  updated_at timestamptz not null default now()
);
alter table public.daily365_snapshots enable row level security;
revoke all on table public.daily365_snapshots from public, anon, authenticated;
grant select, insert, update, delete on table public.daily365_snapshots to authenticated;
drop policy if exists daily365_read_own on public.daily365_snapshots;
drop policy if exists daily365_insert_own on public.daily365_snapshots;
drop policy if exists daily365_update_own on public.daily365_snapshots;
create policy daily365_read_own on public.daily365_snapshots for select to authenticated using ((select auth.uid()) = user_id);
create policy daily365_insert_own on public.daily365_snapshots for insert to authenticated with check ((select auth.uid()) = user_id);
create policy daily365_update_own on public.daily365_snapshots for update to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);

drop policy if exists daily365_delete_own on public.daily365_snapshots;
create policy daily365_delete_own on public.daily365_snapshots for delete to authenticated using ((select auth.uid()) = user_id);
