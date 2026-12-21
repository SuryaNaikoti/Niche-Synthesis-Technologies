# Editorial Workflow

Every article in the Niche Synthesis CMS follows an explicit lifecycle enforced by both the UI and a PostgreSQL `BEFORE UPDATE` trigger (`public.enforce_article_workflow`).

## Status Lifecycle
1. **Research (`research`)** — Curated topic with verified sources, audience questions, trend signals, and proposed keywords.
2. **Draft (`draft`)** — Working article created manually or converted from research. Autosave persists changes without publishing.
3. **Pending Review (`review`)** — Submitted draft ready for editorial fact-checking and SEO audit.
4. **Approved (`approved`)** — Reviewed and cleared for publication.
5. **Published (`published`)** — Live on `/blog` and `/blog/:slug`. Enforced database constraint requires:
   - Non-empty content
   - Category (`category_id`)
   - SEO Title (`seo_title`)
   - Meta Description (`meta_description`)
   - Valid `published_at` timestamp
6. **Archived (`archived`)** — Removed from public visibility while retained for records.

## Static SEO Prerendering (Optional)
After Supabase is configured and articles are published:
```powershell
$env:VITE_SUPABASE_URL="https://<your-project>.supabase.co"
$env:VITE_SUPABASE_ANON_KEY="<your-anon-key>"
npx tsx scripts/prerender-blog.ts
```
Uses only the public anon key (protected by RLS) — zero `service_role` credentials required.
