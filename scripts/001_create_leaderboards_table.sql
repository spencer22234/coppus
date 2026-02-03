-- Create leaderboards table to store leaderboard configurations
create table if not exists public.leaderboards (
  id uuid primary key default gen_random_uuid(),
  platform text not null check (platform in ('shock', 'packdraw')),
  prize_amount integer not null,
  is_active boolean default true,
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.leaderboards enable row level security;

-- Allow anyone to read leaderboards (public data)
create policy "leaderboards_select_all"
  on public.leaderboards for select
  using (true);

-- Only authenticated users can insert/update/delete (admin only)
create policy "leaderboards_insert_auth"
  on public.leaderboards for insert
  with check (auth.uid() is not null);

create policy "leaderboards_update_auth"
  on public.leaderboards for update
  using (auth.uid() is not null);

create policy "leaderboards_delete_auth"
  on public.leaderboards for delete
  using (auth.uid() is not null);

-- Insert default leaderboards
insert into public.leaderboards (platform, prize_amount, is_active)
values 
  ('shock', 2000, true),
  ('packdraw', 1000, true)
on conflict do nothing;

-- Create admin_users table for admin authentication
create table if not exists public.admin_users (
  id uuid primary key default gen_random_uuid(),
  username text unique not null,
  password_hash text not null,
  secret_phrase text not null,
  created_at timestamp with time zone default now()
);

-- Enable RLS
alter table public.admin_users enable row level security;

-- Only authenticated users can read admin_users
create policy "admin_users_select_auth"
  on public.admin_users for select
  using (auth.uid() is not null);
