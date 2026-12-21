-- =============================================================================
-- Migration 002: Harden search_path on public.enforce_article_workflow()
-- =============================================================================
-- Forward-only migration addressing audit finding MED-03.
-- Preserves SECURITY INVOKER semantics, workflow transition checks, and
-- optimistic concurrency version incrementing without altering any existing data.
-- =============================================================================

create or replace function public.enforce_article_workflow()
returns trigger
language plpgsql
set search_path = public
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
