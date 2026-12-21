-- =============================================================================
-- Niche Synthesis Editorial CMS — Supabase PostgreSQL Schema & Security (RLS)
-- =============================================================================
-- Run this entire script in: Supabase Dashboard -> SQL Editor -> New Query -> Run
--
-- Features:
--   1. Strict Row Level Security (RLS) — default deny on every table.
--   2. Server-verified administrator check using auth.users.raw_app_meta_data
--      (`role = 'admin'`) + confirmed email (`email_confirmed_at IS NOT NULL`).
--      Users CANNOT modify raw_app_meta_data from client-side code.
--   3. Atomic slug uniqueness via PostgreSQL UNIQUE constraint.
--   4. Workflow state machine enforced via BEFORE UPDATE trigger.
--   5. Optimistic concurrency via monotonic `version` column.
--   6. Append-only activity_logs (no UPDATE/DELETE even for admin).
-- =============================================================================

-- Enable UUID generation if not already active
create extension if not exists pgcrypto;

-- -----------------------------------------------------------------------------
-- 1. Administrator authorization helper (SECURITY DEFINER, read-only)
-- -----------------------------------------------------------------------------
create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select exists (
    select 1
    from auth.users u
    where u.id = auth.uid()
      and u.email_confirmed_at is not null
      and coalesce(u.raw_app_meta_data ->> 'role', '') = 'admin'
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

-- -----------------------------------------------------------------------------
-- 2. Categories table (public read, admin-only write)
-- -----------------------------------------------------------------------------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 80),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 80),
  description text not null default '' check (char_length(description) <= 400),
  created_at timestamptz not null default now()
);

alter table public.categories enable row level security;

drop policy if exists "Public can read categories" on public.categories;
create policy "Public can read categories"
  on public.categories for select
  using (true);

drop policy if exists "Admin can insert categories" on public.categories;
create policy "Admin can insert categories"
  on public.categories for insert
  with check (public.is_admin());

drop policy if exists "Admin can update categories" on public.categories;
create policy "Admin can update categories"
  on public.categories for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can delete categories" on public.categories;
create policy "Admin can delete categories"
  on public.categories for delete
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 3. Articles table (strict published-only public read, full workflow enforcement)
-- -----------------------------------------------------------------------------
create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  slug text not null unique check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$' and char_length(slug) <= 140),
  excerpt text not null default '' check (char_length(excerpt) <= 600),
  content text not null default '' check (char_length(content) <= 200000),
  category_id uuid references public.categories(id) on delete set null,
  tags text[] not null default '{}',
  primary_keyword text not null default '' check (char_length(primary_keyword) <= 120),
  secondary_keywords text[] not null default '{}',
  short_tail_keywords text[] not null default '{}',
  long_tail_keywords text[] not null default '{}',
  search_intent text not null default '' check (char_length(search_intent) <= 120),
  seo_title text not null default '' check (char_length(seo_title) <= 160),
  meta_description text not null default '' check (char_length(meta_description) <= 320),
  canonical_url text not null default '' check (char_length(canonical_url) <= 500),
  featured_image text not null default '' check (char_length(featured_image) <= 1000),
  featured_image_alt text not null default '' check (char_length(featured_image_alt) <= 300),
  author_name text not null default 'Niche Synthesis Editorial Team' check (char_length(author_name) <= 120),
  status text not null default 'draft' check (status in ('research', 'draft', 'review', 'approved', 'published', 'archived')),
  version integer not null default 1 check (version >= 1),
  reading_time integer not null default 1 check (reading_time >= 1),
  table_of_contents jsonb not null default '[]'::jsonb,
  internal_links jsonb not null default '[]'::jsonb,
  external_sources jsonb not null default '[]'::jsonb,
  faq jsonb not null default '[]'::jsonb,
  social_content jsonb not null default '{}'::jsonb,
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint articles_publish_requires_fields check (
    status <> 'published' or (
      char_length(trim(content)) > 0
      and char_length(trim(seo_title)) > 0
      and char_length(trim(meta_description)) > 0
      and category_id is not null
      and published_at is not null
    )
  )
);

create index if not exists idx_articles_public_listing
  on public.articles (status, published_at desc);

create index if not exists idx_articles_public_category
  on public.articles (status, category_id, published_at desc);

create index if not exists idx_articles_status_updated
  on public.articles (status, updated_at desc);

-- Workflow state-machine + optimistic concurrency trigger
create or replace function public.enforce_article_workflow()
returns trigger
language plpgsql
as $$
begin
  if tg_op = 'INSERT' then
    if new.status not in ('research', 'draft') then
      raise exception 'New articles must start as research or draft.';
    end if;
    new.version := 1;
    new.created_at := now();
    new.updated_at := now();
    return new;
  end if;

  -- UPDATE: enforce allowed state transitions
  if old.status <> new.status then
    if not (
      (old.status = 'research' and new.status in ('draft', 'archived')) or
      (old.status = 'draft' and new.status in ('review', 'archived')) or
      (old.status = 'review' and new.status in ('draft', 'approved', 'archived')) or
      (old.status = 'approved' and new.status in ('published', 'draft', 'archived')) or
      (old.status = 'published' and new.status in ('approved', 'draft', 'archived')) or
      (old.status = 'archived' and new.status = 'draft')
    ) then
      raise exception 'Invalid editorial status transition: % -> %', old.status, new.status;
    end if;
  end if;

  if new.status = 'published' and new.published_at is null then
    new.published_at := now();
  end if;

  new.version := old.version + 1;
  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists trg_articles_workflow on public.articles;
create trigger trg_articles_workflow
  before insert or update on public.articles
  for each row execute function public.enforce_article_workflow();

alter table public.articles enable row level security;

drop policy if exists "Public can read published articles" on public.articles;
create policy "Public can read published articles"
  on public.articles for select
  using (
    public.is_admin()
    or (status = 'published' and published_at is not null and published_at <= now())
  );

drop policy if exists "Admin can insert articles" on public.articles;
create policy "Admin can insert articles"
  on public.articles for insert
  with check (public.is_admin());

drop policy if exists "Admin can update articles" on public.articles;
create policy "Admin can update articles"
  on public.articles for update
  using (public.is_admin())
  with check (public.is_admin());

drop policy if exists "Admin can delete articles" on public.articles;
create policy "Admin can delete articles"
  on public.articles for delete
  using (public.is_admin());

-- -----------------------------------------------------------------------------
-- 4. Research Topics (admin-only private dossiers)
-- -----------------------------------------------------------------------------
create table if not exists public.research_topics (
  id uuid primary key default gen_random_uuid(),
  title text not null check (char_length(title) between 1 and 200),
  description text not null default '' check (char_length(description) <= 2000),
  category text not null default '' check (char_length(category) <= 120),
  proposed_keywords text[] not null default '{}',
  search_intent text not null default '' check (char_length(search_intent) <= 120),
  opportunity_score integer not null default 50 check (opportunity_score between 0 and 100),
  research_sources jsonb not null default '[]'::jsonb,
  audience_questions text[] not null default '{}',
  trend_signals text[] not null default '{}',
  editorial_notes text not null default '' check (char_length(editorial_notes) <= 10000),
  status text not null default 'new' check (status in ('new', 'evaluating', 'approved', 'converted', 'archived')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_research_status_updated
  on public.research_topics (status, updated_at desc);

alter table public.research_topics enable row level security;

drop policy if exists "Admin manages research topics" on public.research_topics;
create policy "Admin manages research topics"
  on public.research_topics for all
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- 5. Editorial Settings (admin-only)
-- -----------------------------------------------------------------------------
create table if not exists public.editorial_settings (
  id text primary key,
  default_author_name text not null default 'Niche Synthesis Editorial Team',
  site_origin text not null default 'https://nichesynthesis.online',
  default_og_image text not null default '',
  auto_reading_time_wpm integer not null default 220 check (auto_reading_time_wpm between 120 and 400),
  updated_at timestamptz not null default now()
);

alter table public.editorial_settings enable row level security;

drop policy if exists "Admin manages editorial settings" on public.editorial_settings;
create policy "Admin manages editorial settings"
  on public.editorial_settings for all
  using (public.is_admin())
  with check (public.is_admin());

-- -----------------------------------------------------------------------------
-- 6. Activity Logs (append-only for admin; no UPDATE or DELETE allowed)
-- -----------------------------------------------------------------------------
create table if not exists public.activity_logs (
  id uuid primary key default gen_random_uuid(),
  action text not null check (char_length(action) between 1 and 80),
  entity_type text not null check (entity_type in ('article', 'research', 'category', 'media', 'settings', 'auth')),
  entity_id text,
  summary text not null check (char_length(summary) between 1 and 300),
  actor_uid uuid not null default auth.uid(),
  created_at timestamptz not null default now()
);

alter table public.activity_logs enable row level security;

drop policy if exists "Admin can read activity logs" on public.activity_logs;
create policy "Admin can read activity logs"
  on public.activity_logs for select
  using (public.is_admin());

drop policy if exists "Admin can insert activity logs" on public.activity_logs;
create policy "Admin can insert activity logs"
  on public.activity_logs for insert
  with check (public.is_admin());
