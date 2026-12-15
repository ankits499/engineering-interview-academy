-- Engineering Interview Academy — Zero-Login Personal Supabase Sync Schema
-- Run this once in your Supabase Dashboard -> SQL Editor.

drop table if exists public.study_progress cascade;

create table public.study_progress (
  id text primary key,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.study_progress enable row level security;

create policy "Allow personal sync read"
  on public.study_progress for select
  to anon, authenticated
  using (id = 'ankit-default');

create policy "Allow personal sync insert"
  on public.study_progress for insert
  to anon, authenticated
  with check (id = 'ankit-default');

create policy "Allow personal sync update"
  on public.study_progress for update
  to anon, authenticated
  using (id = 'ankit-default')
  with check (id = 'ankit-default');
