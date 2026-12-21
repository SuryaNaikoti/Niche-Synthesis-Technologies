import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Plus,
  Search,
  Save,
  Trash2,
  ArrowLeft,
  Eye,
  Edit3,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Send,
  Archive,
  RotateCcw,
} from 'lucide-react';
import {
  ARTICLE_STATUS_LABELS,
  ARTICLE_STATUS_TRANSITIONS,
  type Article,
  type ArticleFaqItem,
  type ArticleStatus,
  type Category,
} from '../../types/cms';
import {
  ConcurrencyConflictError,
  deleteArticleAdmin,
  fetchArticleByIdAdmin,
  saveArticleAdmin,
  slugify,
} from '../../lib/supabase/cms';
import { calculateReadingTime } from '../../lib/cms/content';
import { getSafeImageUrl } from '../../lib/security';
import { SafeContentRenderer } from '../../components/admin/SafeContentRenderer';

interface ArticlesManagerProps {
  actorUid: string;
  articles: Article[];
  categories: Category[];
  defaultAuthorName: string;
  initialDraft?: Partial<Article> | null;
  onClearInitialDraft?: () => void;
  onRefresh: () => Promise<void>;
}

const STATUS_BADGE: Record<ArticleStatus, string> = {
  research: 'border-[#333333] bg-[#151515] text-[#A6A396]',
  draft: 'border-[#3A3526] bg-[#19160E] text-[#D7C492]',
  review: 'border-[#2D3A4A] bg-[#101820] text-[#9CC2E5]',
  approved: 'border-[#2B4333] bg-[#0E1A12] text-[#9CD8B0]',
  published: 'border-[#2C4E37] bg-[#0D1E13] text-[#8CE6AB]',
  archived: 'border-[#3D2B28] bg-[#1A110F] text-[#C89C96]',
};

function createEmptyDraft(defaultAuthorName: string, preset?: Partial<Article> | null): Partial<Article> {
  return {
    title: preset?.title || '',
    slug: preset?.slug || '',
    excerpt: preset?.excerpt || '',
    content: preset?.content || '',
    categoryId: preset?.categoryId || '',
    tags: preset?.tags || [],
    primaryKeyword: preset?.primaryKeyword || '',
    secondaryKeywords: preset?.secondaryKeywords || [],
    shortTailKeywords: preset?.shortTailKeywords || [],
    longTailKeywords: preset?.longTailKeywords || [],
    searchIntent: preset?.searchIntent || '',
    seoTitle: preset?.seoTitle || '',
    metaDescription: preset?.metaDescription || '',
    canonicalUrl: preset?.canonicalUrl || '',
    featuredImage: preset?.featuredImage || '',
    featuredImageAlt: preset?.featuredImageAlt || '',
    authorName: preset?.authorName || defaultAuthorName || 'Niche Synthesis Editorial Team',
    status: preset?.status || 'draft',
    faq: preset?.faq || [],
    socialContent: preset?.socialContent || {},
    internalLinks: preset?.internalLinks || [],
    externalSources: preset?.externalSources || [],
  };
}

function splitCsv(raw: string): string[] {
  return raw
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);
}

export function ArticlesManager({
  actorUid,
  articles,
  categories,
  defaultAuthorName,
  initialDraft,
  onClearInitialDraft,
  onRefresh,
}: ArticlesManagerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | ArticleStatus>('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState<'updated' | 'title'>('updated');

  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingVersion, setEditingVersion] = useState<number | undefined>(undefined);
  const [conflictActive, setConflictActive] = useState(false);
  const [draft, setDraft] = useState<Partial<Article> | null>(null);
  const [editorTab, setEditorTab] = useState<'write' | 'preview' | 'seo'>('write');
  const [autosaveState, setAutosaveState] = useState<'idle' | 'saving' | 'saved' | 'error'>('idle');
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const autosaveTimer = useRef<number | null>(null);
  const isInitialMount = useRef(true);

  useEffect(() => {
    if (initialDraft) {
      setEditingId(null);
      setDraft(createEmptyDraft(defaultAuthorName, initialDraft));
      setEditorTab('write');
      setAutosaveState('idle');
      setFeedback(null);
      onClearInitialDraft?.();
    }
  }, [initialDraft, defaultAuthorName, onClearInitialDraft]);

  // Debounced autosave for existing drafts (never auto-publishes, respects optimistic concurrency)
  useEffect(() => {
    if (!draft || !editingId || draft.status === 'published' || conflictActive) return;
    if (isInitialMount.current) {
      isInitialMount.current = false;
      return;
    }
    if (!draft.title?.trim()) return;

    if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current);
    autosaveTimer.current = window.setTimeout(async () => {
      setAutosaveState('saving');
      try {
        const res = await saveArticleAdmin(
          actorUid,
          {
            ...draft,
            title: draft.title || '',
            slug: draft.slug || slugify(draft.title || ''),
          },
          editingId,
          editingVersion,
        );
        setEditingVersion(res.version);
        setAutosaveState('saved');
      } catch (err) {
        if (err instanceof ConcurrencyConflictError) {
          setConflictActive(true);
          setFeedback({ type: 'err', text: err.message });
        }
        setAutosaveState('error');
      }
    }, 2500);

    return () => {
      if (autosaveTimer.current) window.clearTimeout(autosaveTimer.current);
    };
  }, [draft, editingId, editingVersion, conflictActive, actorUid]);

  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    categories.forEach((c) => map.set(c.id, c.name));
    return map;
  }, [categories]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles
      .filter((a) => {
        if (statusFilter !== 'all' && a.status !== statusFilter) return false;
        if (categoryFilter !== 'all' && a.categoryId !== categoryFilter) return false;
        if (q && !a.title.toLowerCase().includes(q) && !a.slug.toLowerCase().includes(q)) return false;
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'title') return a.title.localeCompare(b.title);
        const ta = a.updatedAt ? Date.parse(a.updatedAt) : 0;
        const tb = b.updatedAt ? Date.parse(b.updatedAt) : 0;
        return tb - ta;
      });
  }, [articles, searchQuery, statusFilter, categoryFilter, sortBy]);

  const openNew = () => {
    isInitialMount.current = true;
    setEditingId(null);
    setEditingVersion(undefined);
    setConflictActive(false);
    setDraft(createEmptyDraft(defaultAuthorName));
    setEditorTab('write');
    setAutosaveState('idle');
    setFeedback(null);
  };

  const openEdit = (article: Article) => {
    isInitialMount.current = true;
    setEditingId(article.id);
    setEditingVersion(typeof article.version === 'number' ? article.version : 1);
    setConflictActive(false);
    setDraft({ ...article });
    setEditorTab('write');
    setAutosaveState('idle');
    setFeedback(null);
  };

  const handleReloadLatest = async () => {
    if (!editingId) return;
    setSaving(true);
    try {
      const latest = await fetchArticleByIdAdmin(editingId);
      if (!latest) {
        setFeedback({ type: 'err', text: 'This article was deleted by another session.' });
        return;
      }
      isInitialMount.current = true;
      setDraft({ ...latest });
      setEditingVersion(typeof latest.version === 'number' ? latest.version : 1);
      setConflictActive(false);
      setAutosaveState('idle');
      setFeedback({ type: 'ok', text: 'Reloaded the latest version from Supabase.' });
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to reload latest article.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleSave = async (nextStatus?: ArticleStatus) => {
    if (!draft) return;
    if (!draft.title?.trim()) {
      setFeedback({ type: 'err', text: 'Article title is required.' });
      return;
    }
    const rawFeatured = (draft.featuredImage || '').trim();
    if (rawFeatured && !getSafeImageUrl(rawFeatured)) {
      setFeedback({
        type: 'err',
        text: 'Featured image URL must be an approved static path (/images/...) or a valid https:// URL.',
      });
      return;
    }
    const targetStatus = nextStatus || draft.status || 'draft';
    setSaving(true);
    setFeedback(null);
    try {
      const saved = await saveArticleAdmin(
        actorUid,
        {
          ...draft,
          title: draft.title.trim(),
          slug: slugify(draft.slug || draft.title),
          status: targetStatus,
        },
        editingId || undefined,
        editingId ? editingVersion : undefined,
      );
      setEditingId(saved.id);
      setEditingVersion(saved.version);
      setConflictActive(false);
      setDraft((prev) => (prev ? { ...prev, status: saved.status, slug: saved.slug } : prev));
      setAutosaveState('saved');
      setFeedback({
        type: 'ok',
        text: nextStatus
          ? `Article moved to "${ARTICLE_STATUS_LABELS[nextStatus]}".`
          : 'Article saved.',
      });
      await onRefresh();
    } catch (err) {
      if (err instanceof ConcurrencyConflictError) {
        setConflictActive(true);
      }
      setAutosaveState('error');
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Unable to save article.',
      });
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (article: Article) => {
    setSaving(true);
    try {
      await deleteArticleAdmin(actorUid, article.id, article.title);
      setConfirmDelete(null);
      if (editingId === article.id) {
        setDraft(null);
        setEditingId(null);
      }
      await onRefresh();
    } catch (err) {
      setFeedback({
        type: 'err',
        text: err instanceof Error ? err.message : 'Failed to delete article.',
      });
    } finally {
      setSaving(false);
    }
  };

  const updateFaq = (index: number, patch: Partial<ArticleFaqItem>) => {
    if (!draft) return;
    const list = [...(draft.faq || [])];
    list[index] = { ...list[index], ...patch };
    setDraft({ ...draft, faq: list });
  };

  if (draft) {
    const currentStatus: ArticleStatus = draft.status || 'draft';
    const allowedTransitions = ARTICLE_STATUS_TRANSITIONS[currentStatus];
    const readTime = calculateReadingTime(draft.content || '');

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#1F1F1F] pb-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setDraft(null);
                setEditingId(null);
                setFeedback(null);
              }}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#262626] px-3 py-1.5 text-xs text-[#A6A396] hover:text-[#DEDBC8] cursor-pointer"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back
            </button>
            <span className={`rounded-full border px-2.5 py-0.5 text-[11px] ${STATUS_BADGE[currentStatus]}`}>
              {ARTICLE_STATUS_LABELS[currentStatus]}
            </span>
            <span className="text-xs text-[#7D7B72]">{readTime} min read</span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {autosaveState === 'saving' && (
              <span className="text-[11px] text-[#7D7B72] flex items-center gap-1">
                <Loader2 className="h-3 w-3 animate-spin" /> Saving…
              </span>
            )}
            {autosaveState === 'saved' && (
              <span className="text-[11px] text-[#8CE6AB] flex items-center gap-1">
                <CheckCircle2 className="h-3 w-3" /> Saved
              </span>
            )}
            {autosaveState === 'error' && (
              <span className="text-[11px] text-[#F2B8B0] flex items-center gap-1">
                <AlertCircle className="h-3 w-3" /> Save failed
              </span>
            )}

            <button
              type="button"
              disabled={saving}
              onClick={() => void handleSave()}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#DEDBC8] px-4 py-1.5 text-xs font-semibold text-[#000000] hover:bg-[#ECEAD9] disabled:opacity-50 cursor-pointer"
            >
              <Save className="h-3.5 w-3.5" />
              Save
            </button>

            {allowedTransitions.includes('review') && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('review')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2D3A4A] bg-[#101820] px-3.5 py-1.5 text-xs text-[#9CC2E5] hover:border-[#9CC2E5]/60 cursor-pointer"
              >
                <Send className="h-3.5 w-3.5" />
                Submit for Review
              </button>
            )}
            {allowedTransitions.includes('approved') && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('approved')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2B4333] bg-[#0E1A12] px-3.5 py-1.5 text-xs text-[#9CD8B0] hover:border-[#9CD8B0]/60 cursor-pointer"
              >
                <CheckCircle2 className="h-3.5 w-3.5" />
                Approve
              </button>
            )}
            {allowedTransitions.includes('published') && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('published')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2C4E37] bg-[#14331F] px-3.5 py-1.5 text-xs font-medium text-[#A9F0C0] hover:border-[#8CE6AB]/70 cursor-pointer"
              >
                Publish Approved
              </button>
            )}
            {currentStatus === 'published' && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('draft')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#3A3526] bg-[#19160E] px-3.5 py-1.5 text-xs text-[#D7C492] cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Unpublish
              </button>
            )}
            {allowedTransitions.includes('archived') && (
              <button
                type="button"
                disabled={saving}
                onClick={() => void handleSave('archived')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#2C2C2C] px-3 py-1.5 text-xs text-[#9A978A] hover:text-[#DEDBC8] cursor-pointer"
              >
                <Archive className="h-3.5 w-3.5" />
                Archive
              </button>
            )}
          </div>
        </div>

        {conflictActive && (
          <div
            role="alert"
            className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-[#6E4A24] bg-[#1F150B] px-4 py-3 text-xs text-[#F2D3A8]"
          >
            <span>
              Version conflict detected: this article was modified elsewhere. Your local edits are
              preserved below. Reload the latest version before saving again.
            </span>
            <button
              type="button"
              onClick={() => void handleReloadLatest()}
              disabled={saving}
              className="rounded-full border border-[#F2D3A8]/50 px-3 py-1 text-xs font-medium text-[#F2D3A8] hover:bg-[#F2D3A8]/10 cursor-pointer shrink-0"
            >
              Reload Latest
            </button>
          </div>
        )}

        {feedback && (
          <div
            role="status"
            className={`rounded-lg border px-4 py-2.5 text-xs ${
              feedback.type === 'ok'
                ? 'border-[#233D2E] bg-[#0D1912] text-[#A9E0BE]'
                : 'border-[#4D2923] bg-[#1B0F0D] text-[#F2B8B0]'
            }`}
          >
            {feedback.text}
          </div>
        )}

        {/* Editor Mode Tabs */}
        <div className="flex items-center gap-2 border-b border-[#1F1F1F]">
          {(
            [
              { id: 'write', label: 'Write', icon: Edit3 },
              { id: 'preview', label: 'Safe Preview', icon: Eye },
              { id: 'seo', label: 'SEO & Metadata', icon: Search },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setEditorTab(tab.id)}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs border-b-2 transition-colors cursor-pointer ${
                  editorTab === tab.id
                    ? 'border-[#DEDBC8] text-[#DEDBC8]'
                    : 'border-transparent text-[#7D7B72] hover:text-[#DEDBC8]'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                {tab.label}
              </button>
            );
          })}
        </div>

        {editorTab === 'write' && (
          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-4">
              <input
                type="text"
                value={draft.title || ''}
                onChange={(e) => {
                  const title = e.target.value;
                  setDraft({
                    ...draft,
                    title,
                    slug: editingId ? draft.slug : slugify(title),
                  });
                }}
                placeholder="Article title"
                className="w-full rounded-xl border border-[#242424] bg-[#0A0A0A] px-4 py-3 text-xl font-bold text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/50 focus:outline-none"
              />
              <textarea
                rows={2}
                value={draft.excerpt || ''}
                onChange={(e) => setDraft({ ...draft, excerpt: e.target.value })}
                placeholder="Concise article excerpt for cards and social previews…"
                className="w-full rounded-xl border border-[#242424] bg-[#0A0A0A] px-4 py-3 text-sm text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/50 focus:outline-none"
              />
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-[#7D7B72]">
                  <span>Structured Content (supports ## H2, ### H3, **bold**, `code`, [link](url), lists, &gt; quote, ```code```)</span>
                </div>
                <textarea
                  rows={18}
                  value={draft.content || ''}
                  onChange={(e) => setDraft({ ...draft, content: e.target.value })}
                  placeholder="## Introduction&#10;&#10;Write your editorial article using safe Markdown-like blocks. Raw HTML is intentionally disabled."
                  className="w-full rounded-xl border border-[#242424] bg-[#0A0A0A] p-4 font-mono text-sm leading-relaxed text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/50 focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl border border-[#1F1F1F] bg-[#0C0C0C] p-4 space-y-4">
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">URL Slug</label>
                  <input
                    type="text"
                    value={draft.slug || ''}
                    onChange={(e) => setDraft({ ...draft, slug: slugify(e.target.value) })}
                    className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs font-mono text-[#DEDBC8]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Category</label>
                  <select
                    value={draft.categoryId || ''}
                    onChange={(e) => setDraft({ ...draft, categoryId: e.target.value })}
                    className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                  >
                    <option value="">Select category…</option>
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Author</label>
                  <input
                    type="text"
                    value={draft.authorName || ''}
                    onChange={(e) => setDraft({ ...draft, authorName: e.target.value })}
                    className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Tags (comma-separated)</label>
                  <input
                    type="text"
                    value={(draft.tags || []).join(', ')}
                    onChange={(e) => setDraft({ ...draft, tags: splitCsv(e.target.value) })}
                    placeholder="web development, seo, automation"
                    className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">
                    Featured Image URL (optional)
                  </label>
                  <input
                    type="text"
                    value={draft.featuredImage || ''}
                    onChange={(e) => setDraft({ ...draft, featuredImage: e.target.value })}
                    placeholder="/images/… or https://…"
                    className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                  />
                  <p className="text-[10px] text-[#6E6C64]">
                    Leave blank or use a static asset path or validated https:// image URL.
                  </p>
                </div>
                <div className="space-y-1">
                  <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Featured Image Alt</label>
                  <input
                    type="text"
                    value={draft.featuredImageAlt || ''}
                    onChange={(e) => setDraft({ ...draft, featuredImageAlt: e.target.value })}
                    className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                  />
                </div>
              </div>
            </div>
          </div>
        )}

        {editorTab === 'preview' && (
          <div className="rounded-2xl border border-[#1F1F1F] bg-[#0A0A0A] p-6 md:p-10 max-w-3xl space-y-6">
            <div className="space-y-2 border-b border-[#1F1F1F] pb-5">
              <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7B72]">
                {categoryMap.get(draft.categoryId || '') || 'Uncategorised'} · {readTime} min read
              </p>
              <h2 className="text-3xl font-bold tracking-tight text-[#DEDBC8]">
                {draft.title || 'Untitled Article'}
              </h2>
              {draft.excerpt && <p className="text-sm text-[#A6A396]">{draft.excerpt}</p>}
            </div>
            <SafeContentRenderer content={draft.content || ''} />
          </div>
        )}

        {editorTab === 'seo' && (
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-xl border border-[#1F1F1F] bg-[#0C0C0C] p-5 space-y-4">
              <h3 className="text-sm font-semibold text-[#DEDBC8]">Search Engine Optimisation</h3>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">SEO Title</label>
                <input
                  type="text"
                  value={draft.seoTitle || ''}
                  onChange={(e) => setDraft({ ...draft, seoTitle: e.target.value })}
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Meta Description</label>
                <textarea
                  rows={3}
                  value={draft.metaDescription || ''}
                  onChange={(e) => setDraft({ ...draft, metaDescription: e.target.value })}
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Canonical URL</label>
                <input
                  type="url"
                  value={draft.canonicalUrl || ''}
                  onChange={(e) => setDraft({ ...draft, canonicalUrl: e.target.value })}
                  placeholder={`https://www.nichesynthesis.online/blog/${draft.slug || 'article-slug'}`}
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Primary Keyword</label>
                <input
                  type="text"
                  value={draft.primaryKeyword || ''}
                  onChange={(e) => setDraft({ ...draft, primaryKeyword: e.target.value })}
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Secondary Keywords</label>
                <input
                  type="text"
                  value={(draft.secondaryKeywords || []).join(', ')}
                  onChange={(e) => setDraft({ ...draft, secondaryKeywords: splitCsv(e.target.value) })}
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">Search Intent</label>
                <input
                  type="text"
                  value={draft.searchIntent || ''}
                  onChange={(e) => setDraft({ ...draft, searchIntent: e.target.value })}
                  placeholder="Informational / Commercial"
                  className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
                />
              </div>
            </div>

            <div className="rounded-xl border border-[#1F1F1F] bg-[#0C0C0C] p-5 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#DEDBC8]">FAQ Items</h3>
                <button
                  type="button"
                  onClick={() =>
                    setDraft({
                      ...draft,
                      faq: [...(draft.faq || []), { question: '', answer: '' }],
                    })
                  }
                  className="text-xs text-[#DEDBC8] hover:underline cursor-pointer"
                >
                  + Add FAQ
                </button>
              </div>
              {(draft.faq || []).length === 0 && (
                <p className="text-xs text-[#7D7B72]">No FAQ entries yet.</p>
              )}
              {(draft.faq || []).map((item, idx) => (
                <div key={idx} className="space-y-2 rounded-lg border border-[#242424] bg-[#070707] p-3">
                  <input
                    type="text"
                    value={item.question}
                    onChange={(e) => updateFaq(idx, { question: e.target.value })}
                    placeholder="Question"
                    className="w-full rounded border border-[#2A2A2A] bg-[#000000] px-2.5 py-1.5 text-xs text-[#DEDBC8]"
                  />
                  <textarea
                    rows={2}
                    value={item.answer}
                    onChange={(e) => updateFaq(idx, { answer: e.target.value })}
                    placeholder="Answer"
                    className="w-full rounded border border-[#2A2A2A] bg-[#000000] px-2.5 py-1.5 text-xs text-[#DEDBC8]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        faq: (draft.faq || []).filter((_, i) => i !== idx),
                      })
                    }
                    className="text-[11px] text-[#C89C96] hover:underline cursor-pointer"
                  >
                    Remove
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 flex-1 min-w-[240px]">
          <div className="relative flex-1 max-w-sm">
            <Search className="h-3.5 w-3.5 text-[#7D7B72] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search title or slug…"
              className="w-full rounded-lg border border-[#242424] bg-[#0A0A0A] pl-9 pr-3 py-2 text-xs text-[#DEDBC8] placeholder:text-[#55534C] focus:border-[#DEDBC8]/50 focus:outline-none"
            />
          </div>
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | ArticleStatus)}
            className="rounded-lg border border-[#242424] bg-[#0A0A0A] px-3 py-2 text-xs text-[#DEDBC8]"
          >
            <option value="all">All Statuses</option>
            {(Object.keys(ARTICLE_STATUS_LABELS) as ArticleStatus[]).map((s) => (
              <option key={s} value={s}>
                {ARTICLE_STATUS_LABELS[s]}
              </option>
            ))}
          </select>
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-[#242424] bg-[#0A0A0A] px-3 py-2 text-xs text-[#DEDBC8]"
          >
            <option value="all">All Categories</option>
            {categories.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'updated' | 'title')}
            className="rounded-lg border border-[#242424] bg-[#0A0A0A] px-3 py-2 text-xs text-[#DEDBC8]"
          >
            <option value="updated">Recently Updated</option>
            <option value="title">Title (A–Z)</option>
          </select>
        </div>

        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-4 py-2 text-xs font-semibold text-[#000000] hover:bg-[#ECEAD9] transition-colors cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          New Article
        </button>
      </div>

      {filteredArticles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#2A2A2A] bg-[#0A0A0A] p-12 text-center space-y-3">
          <p className="text-sm text-[#DEDBC8]">No articles match your current view.</p>
          <p className="text-xs text-[#7D7B72]">
            Create your first draft or convert a verified research topic to begin the editorial workflow.
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl border border-[#1F1F1F] bg-[#0A0A0A]">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-[#1F1F1F] text-[11px] uppercase tracking-wider text-[#7D7B72]">
              <tr>
                <th className="px-4 py-3 font-medium">Title</th>
                <th className="px-4 py-3 font-medium">Category</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Read</th>
                <th className="px-4 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#1A1A1A]">
              {filteredArticles.map((article) => (
                <tr key={article.id} className="hover:bg-[#111111] transition-colors">
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => openEdit(article)}
                      className="text-left font-medium text-[#DEDBC8] hover:underline cursor-pointer"
                    >
                      {article.title}
                    </button>
                    <p className="font-mono text-[11px] text-[#6E6C64]">/{article.slug}</p>
                  </td>
                  <td className="px-4 py-3 text-[#A6A396]">
                    {categoryMap.get(article.categoryId) || '—'}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] ${STATUS_BADGE[article.status]}`}>
                      {ARTICLE_STATUS_LABELS[article.status]}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-[#7D7B72]">{article.readingTime || 1}m</td>
                  <td className="px-4 py-3 text-right">
                    <div className="inline-flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => openEdit(article)}
                        className="rounded border border-[#2A2A2A] px-2.5 py-1 text-[11px] text-[#DEDBC8] hover:border-[#DEDBC8]/50 cursor-pointer"
                      >
                        Edit
                      </button>
                      {confirmDelete === article.id ? (
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            disabled={saving}
                            onClick={() => void handleDelete(article)}
                            className="rounded border border-[#6E2D24] bg-[#29110E] px-2 py-1 text-[11px] text-[#F2B8B0] cursor-pointer"
                          >
                            Confirm
                          </button>
                          <button
                            type="button"
                            onClick={() => setConfirmDelete(null)}
                            className="rounded px-2 py-1 text-[11px] text-[#7D7B72] cursor-pointer"
                          >
                            Cancel
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          aria-label={`Delete ${article.title}`}
                          onClick={() => setConfirmDelete(article.id)}
                          className="rounded p-1 text-[#7D7B72] hover:text-[#F2B8B0] cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
