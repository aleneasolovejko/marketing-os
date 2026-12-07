alter table public.posts add column if not exists status text not null default 'ok';
alter table public.posts add column if not exists cta_label text not null default '';
alter table public.posts add column if not exists cta_url text not null default '';
alter table public.posts drop constraint if exists posts_status_chk;
alter table public.posts add constraint posts_status_chk check (status in ('ok','review','rejected'));
alter table public.posts drop constraint if exists posts_cta_chk;
alter table public.posts add constraint posts_cta_chk check (cta_url = '' or cta_url ~ '^https?://');
drop policy if exists "posts read" on public.posts; create policy "posts read" on public.posts for select to authenticated using (status = 'ok' or author = auth.uid() or public.is_admin());
drop policy if exists "posts add" on public.posts; create policy "posts add" on public.posts for insert to authenticated with check (author = auth.uid() and (public.is_admin() or (pinned = false and ((kind in ('post','question') and status = 'ok') or (kind = 'article' and status = 'review')))));
drop policy if exists "posts edit" on public.posts; create policy "posts edit" on public.posts for update to authenticated using (author = auth.uid() or public.is_admin()) with check (public.is_admin() or (author = auth.uid() and pinned = false and ((kind in ('post','question') and status = 'ok') or (kind = 'article' and status = 'review'))));
create table if not exists public.reports (id uuid primary key default gen_random_uuid(), post uuid references public.posts on delete cascade, reporter uuid not null default auth.uid() references auth.users on delete cascade, reason text not null default '', created_at timestamptz not null default now());
alter table public.reports enable row level security;
grant select, insert, delete on public.reports to authenticated;
drop policy if exists "reports add" on public.reports; create policy "reports add" on public.reports for insert to authenticated with check (reporter = auth.uid());
drop policy if exists "reports admin" on public.reports; create policy "reports admin" on public.reports for select to authenticated using (public.is_admin());
drop policy if exists "reports remove" on public.reports; create policy "reports remove" on public.reports for delete to authenticated using (public.is_admin());
create or replace function public.delete_me() returns void language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  delete from public.members where lower(email) = lower(public.my_email());
  delete from auth.users where id = auth.uid();
end $$;
revoke all on function public.delete_me() from public, anon;
grant execute on function public.delete_me() to authenticated;
