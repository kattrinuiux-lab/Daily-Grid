-- =============================================================================
-- Daily Grid — MVP Schema
-- Apply this in the Supabase SQL Editor (Project → SQL → New query → paste → Run).
-- It is idempotent for the most part (uses IF NOT EXISTS / OR REPLACE) so it can
-- be re-run during early development. Once the app has data, prefer migrations.
-- =============================================================================

-- 1. Extensions ---------------------------------------------------------------
create extension if not exists "pgcrypto";  -- for gen_random_uuid()

-- 2. Enums --------------------------------------------------------------------
do $$
begin
  if not exists (select 1 from pg_type where typname = 'day_status') then
    create type day_status as enum ('none', 'partial', 'done', 'off');
  end if;
  if not exists (select 1 from pg_type where typname = 'item_type') then
    create type item_type as enum ('checklist');
    -- Future values: 'task', 'event', 'metric'
  end if;
end$$;

-- 3. Helper: updated_at trigger function --------------------------------------
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 4. profiles -----------------------------------------------------------------
create table if not exists public.profiles (
  id              uuid primary key references auth.users(id) on delete cascade,
  display_name    text,
  timezone        text not null default 'UTC',
  week_starts_on  smallint not null default 1 check (week_starts_on in (0, 1)),
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);

drop trigger if exists trg_profiles_updated_at on public.profiles;
create trigger trg_profiles_updated_at
  before update on public.profiles
  for each row execute function public.set_updated_at();

-- 5. days ---------------------------------------------------------------------
create table if not exists public.days (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  date        date not null,
  note        text,
  status      day_status not null default 'none',
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now(),
  unique (user_id, date)
);

create index if not exists idx_days_user_date_range
  on public.days (user_id, date desc);

drop trigger if exists trg_days_updated_at on public.days;
create trigger trg_days_updated_at
  before update on public.days
  for each row execute function public.set_updated_at();

-- 6. items --------------------------------------------------------------------
create table if not exists public.items (
  id            uuid primary key default gen_random_uuid(),
  day_id        uuid not null references public.days(id) on delete cascade,
  user_id       uuid not null references public.profiles(id) on delete cascade,
  type          item_type not null default 'checklist',
  content       text not null check (char_length(content) <= 500),
  is_completed  boolean not null default false,
  position      integer not null default 0,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_items_day_position
  on public.items (day_id, position);

create index if not exists idx_items_user_completed
  on public.items (user_id, is_completed);

drop trigger if exists trg_items_updated_at on public.items;
create trigger trg_items_updated_at
  before update on public.items
  for each row execute function public.set_updated_at();

-- 7. tags ---------------------------------------------------------------------
create table if not exists public.tags (
  id          uuid primary key default gen_random_uuid(),
  user_id     uuid not null references public.profiles(id) on delete cascade,
  name        text not null check (char_length(name) <= 32),
  color       text not null,
  created_at  timestamptz not null default now()
);

create unique index if not exists idx_tags_user_name_unique
  on public.tags (user_id, lower(name));

-- 8. day_tags (join) ----------------------------------------------------------
create table if not exists public.day_tags (
  day_id      uuid not null references public.days(id) on delete cascade,
  tag_id      uuid not null references public.tags(id) on delete cascade,
  user_id     uuid not null references public.profiles(id) on delete cascade,
  created_at  timestamptz not null default now(),
  primary key (day_id, tag_id)
);

create index if not exists idx_day_tags_tag
  on public.day_tags (tag_id);

create index if not exists idx_day_tags_user
  on public.day_tags (user_id);

-- 9. New-user trigger ---------------------------------------------------------
-- Creates a profiles row whenever a new auth.users row is inserted.
create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (new.id, coalesce(new.raw_user_meta_data->>'display_name', null));
  return new;
end;
$$;

drop trigger if exists trg_on_auth_user_created on auth.users;
create trigger trg_on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- 10. Row Level Security ------------------------------------------------------
alter table public.profiles enable row level security;
alter table public.days     enable row level security;
alter table public.items    enable row level security;
alter table public.tags     enable row level security;
alter table public.day_tags enable row level security;

-- profiles: a user sees and edits only their own profile
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select using (id = auth.uid());

drop policy if exists "profiles_insert_own" on public.profiles;
create policy "profiles_insert_own" on public.profiles
  for insert with check (id = auth.uid());

drop policy if exists "profiles_update_own" on public.profiles;
create policy "profiles_update_own" on public.profiles
  for update using (id = auth.uid()) with check (id = auth.uid());

-- days
drop policy if exists "days_select_own" on public.days;
create policy "days_select_own" on public.days
  for select using (user_id = auth.uid());

drop policy if exists "days_insert_own" on public.days;
create policy "days_insert_own" on public.days
  for insert with check (user_id = auth.uid());

drop policy if exists "days_update_own" on public.days;
create policy "days_update_own" on public.days
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "days_delete_own" on public.days;
create policy "days_delete_own" on public.days
  for delete using (user_id = auth.uid());

-- items
drop policy if exists "items_select_own" on public.items;
create policy "items_select_own" on public.items
  for select using (user_id = auth.uid());

drop policy if exists "items_insert_own" on public.items;
create policy "items_insert_own" on public.items
  for insert with check (user_id = auth.uid());

drop policy if exists "items_update_own" on public.items;
create policy "items_update_own" on public.items
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "items_delete_own" on public.items;
create policy "items_delete_own" on public.items
  for delete using (user_id = auth.uid());

-- tags
drop policy if exists "tags_select_own" on public.tags;
create policy "tags_select_own" on public.tags
  for select using (user_id = auth.uid());

drop policy if exists "tags_insert_own" on public.tags;
create policy "tags_insert_own" on public.tags
  for insert with check (user_id = auth.uid());

drop policy if exists "tags_update_own" on public.tags;
create policy "tags_update_own" on public.tags
  for update using (user_id = auth.uid()) with check (user_id = auth.uid());

drop policy if exists "tags_delete_own" on public.tags;
create policy "tags_delete_own" on public.tags
  for delete using (user_id = auth.uid());

-- day_tags
drop policy if exists "day_tags_select_own" on public.day_tags;
create policy "day_tags_select_own" on public.day_tags
  for select using (user_id = auth.uid());

drop policy if exists "day_tags_insert_own" on public.day_tags;
create policy "day_tags_insert_own" on public.day_tags
  for insert with check (user_id = auth.uid());

drop policy if exists "day_tags_delete_own" on public.day_tags;
create policy "day_tags_delete_own" on public.day_tags
  for delete using (user_id = auth.uid());

-- =============================================================================
-- End of schema.
-- =============================================================================
