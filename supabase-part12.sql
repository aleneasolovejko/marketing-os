-- ob.content: уроки, які адмін завантажує в застосунку
create table if not exists public.ob_lessons(
  key text primary key,
  title text,
  video text,
  notes text,
  quiz jsonb default '[]'::jsonb,
  updated_at timestamptz default now()
);
alter table public.ob_lessons enable row level security;
drop policy if exists "ob_lessons read" on public.ob_lessons;
create policy "ob_lessons read" on public.ob_lessons for select using (true);
drop policy if exists "ob_lessons write" on public.ob_lessons;
create policy "ob_lessons write" on public.ob_lessons for all using (public.is_admin()) with check (public.is_admin());
