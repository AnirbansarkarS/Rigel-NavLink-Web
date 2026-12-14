-- Rigel NavLink Supabase Schema
-- Run this in your Supabase SQL Editor (https://app.supabase.com) to provision tables & RLS policies.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  organization text not null default '',
  role text not null default 'PNT Operator',
  tier text not null default 'NavLink Pro',
  updated_at timestamptz not null default now()
);

create table if not exists public.product_keys (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_name text not null,
  license_key text not null unique,
  status text not null default 'Active',
  device_binding text not null default 'Unassigned',
  expires_at text not null
);

create table if not exists public.payments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  invoice_no text not null,
  description text not null,
  amount text not null,
  status text not null default 'Paid',
  paid_at text not null
);

create table if not exists public.account_updates (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) on delete cascade,
  title text not null,
  channel text not null default 'Constellation',
  summary text not null,
  published_at text not null
);

create table if not exists public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  organization text,
  message text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;
alter table public.product_keys enable row level security;
alter table public.payments enable row level security;
alter table public.account_updates enable row level security;
alter table public.contact_messages enable row level security;

create policy "Users can view own profile" on public.profiles
  for select using (auth.uid() = id);
create policy "Users can upsert own profile" on public.profiles
  for all using (auth.uid() = id);

create policy "Users can view own product keys" on public.product_keys
  for select using (auth.uid() = user_id);

create policy "Users can view own payments" on public.payments
  for select using (auth.uid() = user_id);

create policy "Users can view updates" on public.account_updates
  for select using (user_id is null or auth.uid() = user_id);

create policy "Anyone can submit contact inquiry" on public.contact_messages
  for insert with check (true);

