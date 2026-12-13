-- ob.content: облік відповідей AI-агентів (ліміт на день за тарифом)
create table if not exists public.ai_usage (
  user_id uuid not null references auth.users on delete cascade,
  day date not null,
  n int not null default 0,
  primary key (user_id, day)
);
alter table public.ai_usage enable row level security;
-- політик для клієнта немає: читає і пише тільки Edge Function через service role
