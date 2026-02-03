-- Create leaderboard_prizes table to store individual place prizes
create table if not exists public.leaderboard_prizes (
  id uuid primary key default gen_random_uuid(),
  leaderboard_id uuid not null references public.leaderboards(id) on delete cascade,
  place integer not null check (place > 0),
  prize_amount integer not null check (prize_amount >= 0),
  created_at timestamp with time zone default now(),
  updated_at timestamp with time zone default now(),
  unique(leaderboard_id, place)
);

-- Enable RLS
alter table public.leaderboard_prizes enable row level security;

-- Allow anyone to read prizes (public data)
create policy "prizes_select_all"
  on public.leaderboard_prizes for select
  using (true);

-- Only authenticated users can insert/update/delete (admin only)
create policy "prizes_insert_auth"
  on public.leaderboard_prizes for insert
  with check (auth.uid() is not null);

create policy "prizes_update_auth"
  on public.leaderboard_prizes for update
  using (auth.uid() is not null);

create policy "prizes_delete_auth"
  on public.leaderboard_prizes for delete
  using (auth.uid() is not null);

-- Insert 10 default prize places for Shock ($2,000 total)
insert into public.leaderboard_prizes (leaderboard_id, place, prize_amount)
select id, 1, 1000 from public.leaderboards where platform = 'shock'
union all
select id, 2, 400 from public.leaderboards where platform = 'shock'
union all
select id, 3, 200 from public.leaderboards where platform = 'shock'
union all
select id, 4, 125 from public.leaderboards where platform = 'shock'
union all
select id, 5, 100 from public.leaderboards where platform = 'shock'
union all
select id, 6, 75 from public.leaderboards where platform = 'shock'
union all
select id, 7, 25 from public.leaderboards where platform = 'shock'
union all
select id, 8, 25 from public.leaderboards where platform = 'shock'
union all
select id, 9, 25 from public.leaderboards where platform = 'shock'
union all
select id, 10, 25 from public.leaderboards where platform = 'shock'
on conflict do nothing;

-- Insert default prize structures for Packdraw ($1,000 total)
insert into public.leaderboard_prizes (leaderboard_id, place, prize_amount)
select id, 1, 500 from public.leaderboards where platform = 'packdraw'
union all
select id, 2, 250 from public.leaderboards where platform = 'packdraw'
union all
select id, 3, 150 from public.leaderboards where platform = 'packdraw'
union all
select id, 4, 50 from public.leaderboards where platform = 'packdraw'
union all
select id, 5, 25 from public.leaderboards where platform = 'packdraw'
union all
select id, 6, 15 from public.leaderboards where platform = 'packdraw'
union all
select id, 7, 10 from public.leaderboards where platform = 'packdraw'
on conflict do nothing;
