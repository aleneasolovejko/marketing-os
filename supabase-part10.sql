-- Частина 10: бали для дошки пошани
alter table public.profiles add column if not exists points int default 0;
alter table public.profiles add column if not exists points_month text;
create index if not exists profiles_points_idx on public.profiles(points_month, points desc);
