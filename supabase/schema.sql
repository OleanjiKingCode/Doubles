-- DOUBLES database schema
-- Run this in your Supabase SQL Editor (Dashboard > SQL Editor > New query)

-- NextAuth required tables
create table if not exists users (
  id uuid default gen_random_uuid() primary key,
  name text,
  email text unique,
  "emailVerified" timestamptz,
  image text
);

create table if not exists accounts (
  id uuid default gen_random_uuid() primary key,
  "userId" uuid not null references users(id) on delete cascade,
  type text not null,
  provider text not null,
  "providerAccountId" text not null,
  refresh_token text,
  access_token text,
  expires_at bigint,
  token_type text,
  scope text,
  id_token text,
  session_state text,
  unique(provider, "providerAccountId")
);

create table if not exists sessions (
  id uuid default gen_random_uuid() primary key,
  "sessionToken" text not null unique,
  "userId" uuid not null references users(id) on delete cascade,
  expires timestamptz not null
);

create table if not exists verification_tokens (
  identifier text not null,
  token text not null unique,
  expires timestamptz not null,
  primary key (identifier, token)
);

-- Doubles voting table
create table if not exists votes (
  id uuid default gen_random_uuid() primary key,
  user_id uuid not null references users(id) on delete cascade,
  category_slug text not null,
  item_id text not null,
  created_at timestamptz default now(),
  unique(user_id, category_slug, item_id)
);

create index if not exists idx_votes_user_date on votes (user_id, created_at);
create index if not exists idx_votes_category on votes (category_slug, item_id);

-- Vote counts materialized view for fast reads
create or replace view vote_counts as
select
  category_slug,
  item_id,
  count(*) as vote_count
from votes
group by category_slug, item_id;

-- RLS policies
alter table votes enable row level security;

create policy "Users can insert their own votes"
  on votes for insert
  with check (auth.uid() = user_id);

create policy "Anyone can read votes"
  on votes for select
  using (true);

create policy "Users can delete their own votes"
  on votes for delete
  using (auth.uid() = user_id);
