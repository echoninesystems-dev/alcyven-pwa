-- ALCYVEN by EchoNine — Initial Schema
-- Run this in Supabase SQL Editor (Project → SQL Editor → New query → paste → Run)

-- ── users table ──────────────────────────────────────────────────────────────

create table if not exists public.users (
  id                     uuid primary key references auth.users(id) on delete cascade,
  email                  text not null,
  birthdate              date not null,
  subscription_tier      text not null default 'pulse'
                           check (subscription_tier in ('pulse','wave','current','sync')),
  stripe_customer_id     text,
  stripe_subscription_id text,
  created_at             timestamptz not null default now(),
  updated_at             timestamptz not null default now()
);

-- RLS: users can only see and modify their own row
alter table public.users enable row level security;

create policy "users: select own row"
  on public.users for select
  using (auth.uid() = id);

create policy "users: insert own row"
  on public.users for insert
  with check (auth.uid() = id);

create policy "users: update own row"
  on public.users for update
  using (auth.uid() = id)
  with check (auth.uid() = id);

create policy "users: delete own row"
  on public.users for delete
  using (auth.uid() = id);

-- ── partners table ────────────────────────────────────────────────────────────

create table if not exists public.partners (
  id                uuid primary key default gen_random_uuid(),
  user_id           uuid not null references public.users(id) on delete cascade,
  partner_name      text not null,
  partner_birthdate date not null,
  created_at        timestamptz not null default now()
);

alter table public.partners enable row level security;

create policy "partners: select own rows"
  on public.partners for select
  using (auth.uid() = user_id);

create policy "partners: insert own rows"
  on public.partners for insert
  with check (auth.uid() = user_id);

create policy "partners: update own rows"
  on public.partners for update
  using (auth.uid() = user_id);

create policy "partners: delete own rows"
  on public.partners for delete
  using (auth.uid() = user_id);

-- ── email_preferences table ───────────────────────────────────────────────────

create table if not exists public.email_preferences (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references public.users(id) on delete cascade,
  daily_digest  boolean not null default true,
  weekly_digest boolean not null default false,
  last_sent_at  timestamptz,
  created_at    timestamptz not null default now()
);

alter table public.email_preferences enable row level security;

create policy "email_prefs: select own row"
  on public.email_preferences for select
  using (auth.uid() = user_id);

create policy "email_prefs: insert own row"
  on public.email_preferences for insert
  with check (auth.uid() = user_id);

create policy "email_prefs: update own row"
  on public.email_preferences for update
  using (auth.uid() = user_id);

create policy "email_prefs: delete own row"
  on public.email_preferences for delete
  using (auth.uid() = user_id);

-- ── updated_at trigger ───────────────────────────────────────────────────────

create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger users_updated_at
  before update on public.users
  for each row execute procedure public.set_updated_at();
