# Supabase Architecture Overview

## Services Used
- **Supabase Auth:** Email/password login, email confirmation (`email_confirmed_at`), password reset email flow, server-side `getUser()` session check.
- **PostgreSQL + RLS:** Primary editorial database with row-level security, foreign keys, unique slug constraint, and workflow triggers.
- **Supabase Storage (Optional):** Disabled by default (`VITE_ENABLE_SUPABASE_STORAGE="false"`). When enabled, uses private `editorial-library` and public `editorial-published` buckets.

## Tables (`public` schema)
| Table | Visibility | Purpose |
| :--- | :--- | :--- |
| `articles` | Public `SELECT` ONLY when `status = 'published' AND published_at <= now()`; Admin full CRUD | Editorial articles, SEO metadata, keywords, FAQ, TOC, social content |
| `categories` | Public `SELECT`; Admin write | Blog categories and unique URL slugs |
| `research_topics` | Admin only | Curated research dossiers, sources, questions, trend signals |
| `editorial_settings` | Admin only | Global CMS defaults |
| `activity_logs` | Admin `SELECT` + `INSERT` (append-only) | Audit trail of CMS actions |

## Public Website Isolation
- When `VITE_SUPABASE_URL` or `VITE_SUPABASE_ANON_KEY` is unset, `getSupabaseClient()` returns `null`.
- All marketing routes (`/`, `/about`, `/services`, `/work`, `/expertise`, `/contact`) remain completely unaffected.
