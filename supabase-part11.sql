-- Частина 11: зустрічі і подкасти Ronbi Konbi
create table if not exists public.rk_events (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('meetup','podcast')),
  title text not null,
  starts_at timestamptz,
  place text not null default '',
  link text not null default '',
  descr text not null default '',
  created_at timestamptz not null default now()
);
create table if not exists public.rk_rsvp (
  event_id uuid not null references public.rk_events on delete cascade,
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  created_at timestamptz not null default now(),
  primary key (event_id, user_id)
);
alter table public.rk_events enable row level security;
alter table public.rk_rsvp enable row level security;
drop policy if exists rk_events_read on public.rk_events;
create policy rk_events_read on public.rk_events for select to authenticated using (true);
drop policy if exists rk_events_admin on public.rk_events;
create policy rk_events_admin on public.rk_events for all to authenticated using (public.is_admin()) with check (public.is_admin());
drop policy if exists rk_rsvp_own on public.rk_rsvp;
create policy rk_rsvp_own on public.rk_rsvp for all to authenticated using (user_id = auth.uid()) with check (user_id = auth.uid());
grant select, insert, update, delete on public.rk_events, public.rk_rsvp to authenticated;
