-- Tasknest database setup.
-- Run this once in Supabase: SQL Editor > New query > paste > Run.

create table if not exists public.planner_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null,
  updated_at timestamptz not null default now()
);

-- Only the signed-in owner can see or change their planner.
alter table public.planner_state enable row level security;

create policy "Read own planner" on public.planner_state
  for select using (auth.uid() = user_id);

create policy "Create own planner" on public.planner_state
  for insert with check (auth.uid() = user_id);

create policy "Update own planner" on public.planner_state
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);

create policy "Delete own planner" on public.planner_state
  for delete using (auth.uid() = user_id);
