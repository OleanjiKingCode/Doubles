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

-- Anonymous votes table (IP-based, no auth required)
create table if not exists anonymous_votes (
  id uuid default gen_random_uuid() primary key,
  ip_address text not null,
  category_slug text not null,
  item_id text not null,
  created_at timestamptz default now(),
  unique(ip_address, category_slug, item_id)
);

create index if not exists idx_anon_votes_ip on anonymous_votes (ip_address);
create index if not exists idx_anon_votes_category on anonymous_votes (category_slug, item_id);

alter table anonymous_votes enable row level security;

create policy "Anyone can read anonymous votes"
  on anonymous_votes for select
  using (true);

-- Vote counts view — merges authenticated + anonymous votes
create or replace view vote_counts as
select
  category_slug,
  item_id,
  count(*) as vote_count
from (
  select category_slug, item_id from votes
  union all
  select category_slug, item_id from anonymous_votes
) combined
group by category_slug, item_id;

-- User-created debates
create table if not exists debates (
  id uuid default gen_random_uuid() primary key,
  slug text not null unique,
  name text not null,
  description text not null,
  icon text not null default 'MessageSquare',
  creator_id uuid not null references users(id) on delete cascade,
  ipfs_cid text,
  status text not null default 'active' check (status in ('active', 'pending', 'removed')),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_debates_slug on debates (slug);
create index if not exists idx_debates_creator on debates (creator_id);
create index if not exists idx_debates_status on debates (status);
create index if not exists idx_debates_created on debates (created_at desc);

-- Full-text search on debate name + description
alter table debates add column if not exists fts tsvector
  generated always as (to_tsvector('english', name || ' ' || description)) stored;
create index if not exists idx_debates_fts on debates using gin (fts);

-- Items within user-created debates
create table if not exists debate_items (
  id uuid default gen_random_uuid() primary key,
  debate_id uuid not null references debates(id) on delete cascade,
  item_slug text not null,
  name text not null,
  description text not null,
  strengths text[] not null default '{}',
  sort_order int not null default 0,
  created_at timestamptz default now(),
  unique(debate_id, item_slug)
);

create index if not exists idx_debate_items_debate on debate_items (debate_id);

alter table debates enable row level security;
alter table debate_items enable row level security;

create policy "Anyone can read active debates"
  on debates for select
  using (status = 'active');

create policy "Authenticated users can create debates"
  on debates for insert
  with check (auth.uid() = creator_id);

create policy "Creators can update their own debates"
  on debates for update
  using (auth.uid() = creator_id);

create policy "Anyone can read debate items"
  on debate_items for select
  using (true);

create policy "Debate creators can insert items"
  on debate_items for insert
  with check (
    exists (select 1 from debates where id = debate_id and creator_id = auth.uid())
  );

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
