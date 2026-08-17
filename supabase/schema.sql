-- Phase 1. Run this in the Supabase SQL editor.
-- The rest of the schema (clients, sessions, payments, progress) comes in Phase 2.

create table leads (
  id bigint generated always as identity primary key,
  name text not null,
  phone text not null,
  goal text not null,
  preferred_time text not null,
  source text not null default 'website',
  status text not null default 'new' check (status in ('new', 'contacted', 'converted', 'lost')),
  notes text,
  created_at timestamptz not null default now()
);

-- Nothing reaches this table except the server route, which uses the service key.
alter table leads enable row level security;
