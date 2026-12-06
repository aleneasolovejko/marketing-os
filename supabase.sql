-- Marketing AS: акаунти, проєкти, команда і файли
create table if not exists public.projects (
  id text primary key,
  owner uuid not null default auth.uid() references auth.users on delete cascade,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
create table if not exists public.members (
  project_id text not null references public.projects(id) on delete cascade,
  email text not null,
  role text not null default 'editor' check (role in ('editor','viewer')),
  created_at timestamptz not null default now(),
  primary key (project_id, email)
);
create table if not exists public.kv (
  user_id uuid not null default auth.uid() references auth.users on delete cascade,
  key text not null,
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now(),
  primary key (user_id, key)
);

alter table public.projects enable row level security;
alter table public.members enable row level security;
alter table public.kv enable row level security;

create or replace function public.my_email() returns text
language sql stable as $$ select lower(coalesce(auth.jwt()->>'email','')) $$;

create or replace function public.proj_role(pid text) returns text
language sql stable security definer set search_path = public as $$
  select case
    when exists (select 1 from public.projects where id = pid and owner = auth.uid()) then 'owner'
    else (select role from public.members where project_id = pid and lower(email) = public.my_email())
  end
$$;

drop policy if exists "projects read" on public.projects;
drop policy if exists "projects add" on public.projects;
drop policy if exists "projects edit" on public.projects;
drop policy if exists "projects remove" on public.projects;
create policy "projects read" on public.projects for select to authenticated
  using (owner = auth.uid() or public.proj_role(id) is not null);
create policy "projects add" on public.projects for insert to authenticated
  with check (owner = auth.uid());
create policy "projects edit" on public.projects for update to authenticated
  using (public.proj_role(id) in ('owner','editor'))
  with check (public.proj_role(id) in ('owner','editor'));
create policy "projects remove" on public.projects for delete to authenticated
  using (owner = auth.uid());

drop policy if exists "members read" on public.members;
drop policy if exists "members manage" on public.members;
create policy "members read" on public.members for select to authenticated
  using (public.proj_role(project_id) = 'owner' or lower(email) = public.my_email());
create policy "members manage" on public.members for all to authenticated
  using (public.proj_role(project_id) = 'owner')
  with check (public.proj_role(project_id) = 'owner');

drop policy if exists "kv own" on public.kv;
create policy "kv own" on public.kv for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

grant select, insert, update, delete on public.projects, public.members, public.kv to authenticated;

-- сховище файлів проєктів (приватне)
insert into storage.buckets (id, name, public, file_size_limit)
values ('files', 'files', false, 52428800)
on conflict (id) do nothing;

drop policy if exists "files read" on storage.objects;
drop policy if exists "files add" on storage.objects;
drop policy if exists "files remove" on storage.objects;
create policy "files read" on storage.objects for select to authenticated
  using (bucket_id = 'files' and public.proj_role((storage.foldername(name))[1]) is not null);
create policy "files add" on storage.objects for insert to authenticated
  with check (bucket_id = 'files' and public.proj_role((storage.foldername(name))[1]) in ('owner','editor'));
create policy "files remove" on storage.objects for delete to authenticated
  using (bucket_id = 'files' and public.proj_role((storage.foldername(name))[1]) in ('owner','editor'));
