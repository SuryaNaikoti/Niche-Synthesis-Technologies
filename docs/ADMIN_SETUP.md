# Admin Panel & Supabase Setup Guide

The Niche Synthesis editorial CMS uses **Supabase** (`@supabase/supabase-js`) with PostgreSQL Row Level Security (RLS) and Supabase Auth. **No CLI, no JDK, and no billing card are required.**

## 1. Create a Supabase Project (Free Tier)
1. Go to [supabase.com](https://supabase.com/) and create a new project (e.g. `niche-synthesis`).
2. Save the database password securely in your password manager.

## 2. Run the CMS Schema & Security Script
1. In your Supabase project, open **SQL Editor → New query**.
2. Copy the entire contents of [`supabase/migrations/001_cms_schema.sql`](../supabase/migrations/001_cms_schema.sql).
3. Click **Run**. This creates all 5 tables (`categories`, `articles`, `research_topics`, `editorial_settings`, `activity_logs`), `public.is_admin()`, the workflow state-machine trigger, optimistic concurrency `version` checks, and strict RLS policies.

## 3. Configure Environment Variables
From **Project Settings → API**, copy:
- **Project URL** → `VITE_SUPABASE_URL`
- **anon / public key** → `VITE_SUPABASE_ANON_KEY`

Paste them into your local `.env` (gitignored — never commit) and Vercel Project Settings → Environment Variables.
**Never** put the `service_role` key in `.env` or frontend code.

Keep `VITE_ENABLE_SUPABASE_STORAGE="false"` until you decide to create Storage buckets (`editorial-library` private, `editorial-published` public).

## 4. Create Your Admin Account
Follow [ADMIN_PROVISIONING.md](./ADMIN_PROVISIONING.md) — takes ~60 seconds in the Supabase Dashboard!
