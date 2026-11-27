-- TripMate AI Supabase schema
-- Run this in Supabase SQL editor

create table if not exists public.trips (
  id text primary key,
  name text not null,
  destination text,
  country text,
  image text,
  start_date text,
  end_date text,
  travelers integer,
  budget numeric,
  spent numeric,
  status text,
  itinerary text,
  accommodation text,
  transportation text,
  documents jsonb
);

create table if not exists public.expenses (
  id text primary key,
  name text not null,
  amount numeric,
  category text,
  date text,
  payment_method text,
  description text
);

create table if not exists public.destinations (
  id text primary key,
  name text not null,
  country text,
  image text,
  rating numeric,
  budget numeric,
  best_time text,
  category text,
  description text,
  attractions jsonb,
  restaurants jsonb,
  tips jsonb
);

create table if not exists public.users (
  id text primary key,
  password_hash text,
  name text,
  email text,
  phone text,
  country text,
  gender text,
  avatar text,
  total_trips integer,
  places_visited integer,
  countries_explored integer,
  completed_trips integer,
  preferences jsonb
);

create table if not exists public.notifications (
  id text primary key,
  title text,
  message text,
  time text,
  read boolean
);

create table if not exists public.packing_items (
  id text primary key,
  name text,
  category text,
  checked boolean
);

-- Grant privileges to anon/authenticated roles
grant all on public.trips to anon, authenticated;
grant all on public.expenses to anon, authenticated;
grant all on public.destinations to anon, authenticated;
grant all on public.users to anon, authenticated;
grant all on public.notifications to anon, authenticated;
grant all on public.packing_items to anon, authenticated;

-- Allow anonymous read/write for demo (adjust RLS for production)
alter table public.trips enable row level security;
alter table public.expenses enable row level security;
alter table public.destinations enable row level security;
alter table public.users enable row level security;
alter table public.notifications enable row level security;
alter table public.packing_items enable row level security;

drop policy if exists "demo_all_trips" on public.trips;
drop policy if exists "demo_all_expenses" on public.expenses;
drop policy if exists "demo_all_destinations" on public.destinations;
drop policy if exists "demo_all_users" on public.users;
drop policy if exists "demo_all_notifications" on public.notifications;
drop policy if exists "demo_all_packing" on public.packing_items;

create policy "demo_all_trips" on public.trips for all using (true) with check (true);
create policy "demo_all_expenses" on public.expenses for all using (true) with check (true);
create policy "demo_all_destinations" on public.destinations for all using (true) with check (true);
create policy "demo_all_users" on public.users for all using (true) with check (true);
create policy "demo_all_notifications" on public.notifications for all using (true) with check (true);
create policy "demo_all_packing" on public.packing_items for all using (true) with check (true);
