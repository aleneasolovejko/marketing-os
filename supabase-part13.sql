-- ob.content: підписки і повідомлення
create table if not exists public.ob_follows(
  follower uuid not null references auth.users(id) on delete cascade,
  followee uuid not null references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  primary key(follower,followee)
);
alter table public.ob_follows enable row level security;
drop policy if exists "follows read" on public.ob_follows;
create policy "follows read" on public.ob_follows for select using (auth.uid() is not null);
drop policy if exists "follows write" on public.ob_follows;
create policy "follows write" on public.ob_follows for all using (follower=auth.uid()) with check (follower=auth.uid());

create table if not exists public.ob_msgs(
  id bigserial primary key,
  chat text not null,
  sender uuid not null references auth.users(id) on delete cascade,
  sender_name text,
  body text default '',
  sticker text default '',
  created_at timestamptz default now()
);
create index if not exists ob_msgs_chat on public.ob_msgs(chat,created_at);
alter table public.ob_msgs enable row level security;
-- групи (g:...) бачать усі учасники, особисті (dm:a:b) тільки двоє
drop policy if exists "msgs read" on public.ob_msgs;
create policy "msgs read" on public.ob_msgs for select using (
  auth.uid() is not null and (chat like 'g:%' or position(auth.uid()::text in chat)>0));
drop policy if exists "msgs send" on public.ob_msgs;
create policy "msgs send" on public.ob_msgs for insert with check (
  sender=auth.uid() and (chat like 'g:%' or position(auth.uid()::text in chat)>0));
