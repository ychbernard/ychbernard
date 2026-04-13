create extension if not exists "pgcrypto";

create table if not exists public.conversations (
  id uuid primary key default gen_random_uuid(),
  kind text not null check (kind in ('reply', 'follow_up', 'proposal')),
  client_message text not null,
  generated_email text not null,
  created_at timestamptz not null default now()
);

alter table public.conversations enable row level security;

create policy "Allow authenticated read"
  on public.conversations for select
  to authenticated
  using (true);

create policy "Allow service role insert"
  on public.conversations for insert
  to service_role
  with check (true);
