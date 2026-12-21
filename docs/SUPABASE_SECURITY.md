# Supabase Security Model

## Core Controls
1. **Default-Deny RLS:** Row Level Security is enabled on all 5 tables with explicit policies only.
2. **Server-Enforced Admin Check:** `public.is_admin()` checks `auth.users` directly (`email_confirmed_at IS NOT NULL` AND `raw_app_meta_data ->> 'role' = 'admin'`). Clients cannot tamper with `raw_app_meta_data`.
3. **Atomic Slug Uniqueness:** PostgreSQL `UNIQUE` constraint on `articles.slug` and `categories.slug` eliminates race conditions.
4. **Workflow State Machine Trigger:** `public.enforce_article_workflow()` blocks direct `research/draft/review/archived -> published` transitions and enforces required SEO fields via a `CHECK` constraint.
5. **Optimistic Concurrency:** Every update checks `eq('version', expectedVersion)` and atomically increments `version` in the trigger.
6. **Append-Only Audit Log:** `activity_logs` has no `UPDATE` or `DELETE` policies even for administrators.
7. **Zero `dangerouslySetInnerHTML`:** Structured content renders safely through `SafeContentRenderer.tsx` and links/images are validated with `getSafeExternalUrl()` / `getSafeImageUrl()`.
8. **Minimal CSP:** `vercel.json` restricts connections to `https://*.supabase.co` and `wss://*.supabase.co` only.
