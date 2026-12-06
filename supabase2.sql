-- ЧАСТИНА 3: спільнота
create table if not exists public.admins (email text primary key);
alter table public.admins enable row level security;
create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = public as $$ select exists (select 1 from public.admins where lower(email) = public.my_email()) $$;
create table if not exists public.posts (id uuid primary key default gen_random_uuid(), author uuid not null default auth.uid() references auth.users on delete cascade, author_name text not null default '', author_ig text not null default '', kind text not null default 'post' check (kind in ('post','question','update','article')), title text not null default '', body text not null default '', image text, pinned boolean not null default false, created_at timestamptz not null default now());
create table if not exists public.comments (id uuid primary key default gen_random_uuid(), post_id uuid not null references public.posts on delete cascade, author uuid not null default auth.uid() references auth.users on delete cascade, author_name text not null default '', body text not null, created_at timestamptz not null default now());
create table if not exists public.likes (post_id uuid not null references public.posts on delete cascade, user_id uuid not null default auth.uid() references auth.users on delete cascade, primary key (post_id, user_id));
alter table public.posts enable row level security;
alter table public.comments enable row level security;
alter table public.likes enable row level security;
drop policy if exists "posts read" on public.posts; create policy "posts read" on public.posts for select to authenticated using (true);
drop policy if exists "posts add" on public.posts; create policy "posts add" on public.posts for insert to authenticated with check (author = auth.uid() and (public.is_admin() or (kind in ('post','question') and pinned = false)));
drop policy if exists "posts edit" on public.posts; create policy "posts edit" on public.posts for update to authenticated using (author = auth.uid() or public.is_admin()) with check (public.is_admin() or (author = auth.uid() and kind in ('post','question') and pinned = false));
drop policy if exists "posts remove" on public.posts; create policy "posts remove" on public.posts for delete to authenticated using (author = auth.uid() or public.is_admin());
drop policy if exists "comments read" on public.comments; create policy "comments read" on public.comments for select to authenticated using (true);
drop policy if exists "comments add" on public.comments; create policy "comments add" on public.comments for insert to authenticated with check (author = auth.uid());
drop policy if exists "comments remove" on public.comments; create policy "comments remove" on public.comments for delete to authenticated using (author = auth.uid() or public.is_admin());
drop policy if exists "likes read" on public.likes; create policy "likes read" on public.likes for select to authenticated using (true);
drop policy if exists "likes add" on public.likes; create policy "likes add" on public.likes for insert to authenticated with check (user_id = auth.uid());
drop policy if exists "likes remove" on public.likes; create policy "likes remove" on public.likes for delete to authenticated using (user_id = auth.uid());
grant select, insert, update, delete on public.posts, public.comments, public.likes to authenticated;
grant execute on function public.is_admin() to authenticated;

-- ЧАСТИНА 4: портфоліо і каталог експертів
create table if not exists public.profiles (id uuid primary key default auth.uid() references auth.users on delete cascade, name text not null default '', role text not null default '', city text not null default '', bio text not null default '', price text not null default '', ig text not null default '', tg text not null default '', avatar text, open boolean not null default true, updated_at timestamptz not null default now());
create table if not exists public.works (id uuid primary key default gen_random_uuid(), author uuid not null default auth.uid() references public.profiles(id) on delete cascade, title text not null default '', category text not null default '', cover text, images text[] not null default '{}', body text not null default '', result text not null default '', link text not null default '', created_at timestamptz not null default now());
alter table public.profiles enable row level security;
alter table public.works enable row level security;
drop policy if exists "profiles read" on public.profiles; create policy "profiles read" on public.profiles for select to anon, authenticated using (true);
drop policy if exists "profiles own" on public.profiles; create policy "profiles own" on public.profiles for all to authenticated using (id = auth.uid()) with check (id = auth.uid());
drop policy if exists "works read" on public.works; create policy "works read" on public.works for select to anon, authenticated using (true);
drop policy if exists "works own" on public.works; create policy "works own" on public.works for all to authenticated using (author = auth.uid() or public.is_admin()) with check (author = auth.uid());
grant select on public.profiles, public.works to anon;
grant select, insert, update, delete on public.profiles, public.works to authenticated;
insert into storage.buckets (id, name, public, file_size_limit) values ('media', 'media', true, 10485760) on conflict (id) do nothing;
drop policy if exists "media read" on storage.objects; create policy "media read" on storage.objects for select to anon, authenticated using (bucket_id = 'media');
drop policy if exists "media add" on storage.objects; create policy "media add" on storage.objects for insert to authenticated with check (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
drop policy if exists "media remove" on storage.objects; create policy "media remove" on storage.objects for delete to authenticated using (bucket_id = 'media' and (storage.foldername(name))[1] = auth.uid()::text);
do $$ begin alter publication supabase_realtime add table public.posts, public.comments, public.likes; exception when others then null; end $$;
