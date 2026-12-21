import { useEffect, useRef, useState, type ChangeEvent } from 'react';
import {
  Upload,
  Trash2,
  Copy,
  Check,
  Save,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';
import type { Article, Category, EditorialSettings } from '../../types/cms';
import {
  deleteCategoryAdmin,
  deleteEditorialImage,
  isMediaStorageConfigured,
  listPrivateLibraryImages,
  promoteLibraryImageToPublished,
  saveCategoryAdmin,
  saveEditorialSettings,
  slugify,
  uploadPrivateLibraryImage,
  type PrivateMediaAsset,
} from '../../lib/supabase/cms';

// --- CATEGORIES ---

export function CategoriesManager({
  actorUid,
  categories,
  onRefresh,
}: {
  actorUid: string;
  categories: Category[];
  onRefresh: () => Promise<void>;
}) {
  const [name, setName] = useState('');
  const [slug, setSlug] = useState('');
  const [description, setDescription] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handleAdd = async () => {
    if (!name.trim()) {
      setError('Category name is required.');
      return;
    }
    setSaving(true);
    setError(null);
    try {
      await saveCategoryAdmin(actorUid, {
        name: name.trim(),
        slug: slugify(slug || name),
        description: description.trim(),
      });
      setName('');
      setSlug('');
      setDescription('');
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to save category.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (cat: Category) => {
    setError(null);
    try {
      await deleteCategoryAdmin(actorUid, cat.id, cat.name);
      await onRefresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to delete category.');
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-5 space-y-4">
        <h2 className="text-sm font-semibold text-[#DEDBC8]">Add Category</h2>
        {error && (
          <p role="alert" className="text-xs text-[#F2B8B0]">
            {error}
          </p>
        )}
        <div className="grid gap-3 md:grid-cols-3">
          <input
            type="text"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              setSlug(slugify(e.target.value));
            }}
            placeholder="Category name"
            className="rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
          />
          <input
            type="text"
            value={slug}
            onChange={(e) => setSlug(slugify(e.target.value))}
            placeholder="url-slug"
            className="rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 font-mono text-xs text-[#DEDBC8]"
          />
          <input
            type="text"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Short description"
            className="rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-xs text-[#DEDBC8]"
          />
        </div>
        <button
          type="button"
          disabled={saving}
          onClick={() => void handleAdd()}
          className="rounded-full bg-[#DEDBC8] px-4 py-1.5 text-xs font-semibold text-[#000000] cursor-pointer"
        >
          Create Category
        </button>
      </div>

      {categories.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#2A2A2A] p-10 text-center text-xs text-[#7D7B72]">
          No categories created yet.
        </div>
      ) : (
        <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-4 flex items-start justify-between gap-3"
            >
              <div>
                <h3 className="text-sm font-semibold text-[#DEDBC8]">{cat.name}</h3>
                <p className="font-mono text-[11px] text-[#6E6C64]">/blog/category/{cat.slug}</p>
                {cat.description && <p className="mt-1 text-xs text-[#9A978A]">{cat.description}</p>}
              </div>
              <button
                type="button"
                aria-label={`Delete ${cat.name}`}
                onClick={() => void handleDelete(cat)}
                className="text-[#7D7B72] hover:text-[#F2B8B0] cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- MEDIA LIBRARY (Private editorial/library → Explicit Promote to editorial/published/{articleId}) ---

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/avif']);
const MAX_BYTES = 5 * 1024 * 1024;

export function MediaLibraryManager({
  actorUid,
  articles,
}: {
  actorUid: string;
  articles: Article[];
}) {
  const storageEnabled = isMediaStorageConfigured();
  const [assets, setAssets] = useState<PrivateMediaAsset[]>([]);
  const [loading, setLoading] = useState(storageEnabled);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [promoted, setPromoted] = useState<{ url: string; name: string } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [targetArticleId, setTargetArticleId] = useState('');
  const [confirmDelete, setConfirmDelete] = useState<string | null>(null);
  const blobUrlsRef = useRef<string[]>([]);

  const revokeUrls = () => {
    blobUrlsRef.current.forEach((u) => URL.revokeObjectURL(u));
    blobUrlsRef.current = [];
  };

  const load = async () => {
    if (!storageEnabled) {
      setLoading(false);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      revokeUrls();
      const list = await listPrivateLibraryImages();
      blobUrlsRef.current = list.map((item) => item.previewUrl);
      setAssets(list);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to load private media library.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!storageEnabled) return;
    void load();
    return () => revokeUrls();
  }, [storageEnabled]);

  if (!storageEnabled) {
    return (
      <div className="rounded-2xl border border-[#2D2A20] bg-[#12110C] p-8 md:p-10 space-y-4 max-w-2xl">
        <div className="flex items-center gap-3 text-[#DEDBC8]">
          <AlertTriangle className="h-5 w-5 text-[#D7C492] shrink-0" aria-hidden="true" />
          <h2 className="text-base font-semibold">
            Media storage is not configured. Image uploads are temporarily unavailable.
          </h2>
        </div>
        <p className="text-sm leading-relaxed text-[#A6A396]">
          Authentication and PostgreSQL database remain fully active. You can create, review, approve,
          and publish articles without a featured image, or assign an approved static website asset
          (for example <code className="text-[#DEDBC8]">/images/...</code>) or a validated{' '}
          <code className="text-[#DEDBC8]">https://</code> image URL directly in the article editor.
        </p>
        <p className="text-xs text-[#7D7B72]">
          Upload, delete, and promote actions are disabled until{' '}
          <code className="text-[#A6A396]">VITE_ENABLE_SUPABASE_STORAGE=true</code> is configured.
        </p>
      </div>
    );
  }

  const handleUpload = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;
    if (!ALLOWED_TYPES.has(file.type)) {
      setError('Only JPEG, PNG, WebP, and AVIF images are permitted.');
      return;
    }
    if (file.size <= 0 || file.size > MAX_BYTES) {
      setError('File size must be under 5 MB.');
      return;
    }
    setUploading(true);
    setError(null);
    try {
      await uploadPrivateLibraryImage(actorUid, file);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Upload failed.');
    } finally {
      setUploading(false);
    }
  };

  const handlePromote = async (asset: PrivateMediaAsset) => {
    if (!targetArticleId) {
      setError('Select a target article before promoting an asset to the public folder.');
      return;
    }
    setError(null);
    setPromoted(null);
    try {
      const result = await promoteLibraryImageToPublished(
        actorUid,
        asset.fullPath,
        targetArticleId,
        false,
      );
      setPromoted({ url: result.publicUrl, name: asset.name });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to promote asset.');
    }
  };

  const handleDelete = async (asset: PrivateMediaAsset) => {
    setError(null);
    try {
      await deleteEditorialImage(actorUid, asset.fullPath);
      setConfirmDelete(null);
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete media asset.');
    }
  };

  const handleCopy = async (url: string) => {
    await navigator.clipboard.writeText(url);
    setCopiedUrl(url);
    window.setTimeout(() => setCopiedUrl(null), 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs text-[#DEDBC8] font-medium">Private Editorial Library</p>
          <p className="text-xs text-[#9A978A]">
            Assets here are private and previewed via authenticated blobs (no public token URLs).
            Promote an image to <code className="text-[#DEDBC8]">editorial/published/</code> for a
            specific article before using its URL publicly.
          </p>
        </div>
        <label className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-4 py-2 text-xs font-semibold text-[#000000] hover:bg-[#ECEAD9] cursor-pointer shrink-0">
          {uploading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Upload className="h-3.5 w-3.5" />}
          <span>{uploading ? 'Uploading…' : 'Upload Private Asset'}</span>
          <input
            type="file"
            accept="image/jpeg,image/png,image/webp,image/avif"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      </div>

      {articles.length > 0 && (
        <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-4">
          <label htmlFor="promote-article-select" className="text-xs text-[#9A978A]">
            Promote target article:
          </label>
          <select
            id="promote-article-select"
            value={targetArticleId}
            onChange={(e) => setTargetArticleId(e.target.value)}
            className="rounded-lg border border-[#262626] bg-[#050505] px-3 py-1.5 text-xs text-[#DEDBC8] min-w-[220px]"
          >
            <option value="">Select article…</option>
            {articles.map((a) => (
              <option key={a.id} value={a.id}>
                {a.title} ({a.status})
              </option>
            ))}
          </select>
        </div>
      )}

      {error && (
        <div
          role="alert"
          className="rounded-lg border border-[#4D2923] bg-[#1B0F0D] px-4 py-2.5 text-xs text-[#F2B8B0]"
        >
          {error}
        </div>
      )}

      {promoted && (
        <div className="rounded-lg border border-[#233D2E] bg-[#0D1912] px-4 py-3 text-xs text-[#A9E0BE] flex flex-wrap items-center justify-between gap-3">
          <span>
            Promoted <strong>{promoted.name}</strong> to public storage.
          </span>
          <button
            type="button"
            onClick={() => void handleCopy(promoted.url)}
            className="inline-flex items-center gap-1.5 rounded border border-[#2C4E37] px-2.5 py-1 text-[11px] text-[#A9E0BE] cursor-pointer"
          >
            {copiedUrl === promoted.url ? <Check className="h-3 w-3" /> : <Copy className="h-3 w-3" />}
            Copy Published URL
          </button>
        </div>
      )}

      {loading ? (
        <div className="text-xs text-[#7D7B72] flex items-center gap-2">
          <Loader2 className="h-3.5 w-3.5 animate-spin" /> Loading private media library…
        </div>
      ) : assets.length === 0 ? (
        <div className="rounded-xl border border-dashed border-[#2A2A2A] p-12 text-center text-xs text-[#7D7B72]">
          No images uploaded to <code className="text-[#DEDBC8]">editorial/library</code> yet.
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((asset) => (
            <div
              key={asset.fullPath}
              className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] overflow-hidden"
            >
              <div className="aspect-video bg-[#111111]">
                <img
                  src={asset.previewUrl}
                  alt={asset.name}
                  className="h-full w-full object-cover"
                  loading="lazy"
                />
              </div>
              <div className="p-3 space-y-2.5">
                <p className="truncate text-[11px] font-mono text-[#A6A396]">{asset.name}</p>
                <div className="flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => void handlePromote(asset)}
                    className="inline-flex items-center gap-1 rounded border border-[#2C4E37] bg-[#0E1E13] px-2.5 py-1 text-[11px] text-[#9CD8B0] hover:border-[#8CE6AB]/60 cursor-pointer"
                  >
                    Promote
                    <ArrowUpRight className="h-3 w-3" />
                  </button>
                  {confirmDelete === asset.fullPath ? (
                    <div className="inline-flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => void handleDelete(asset)}
                        className="rounded border border-[#6E2D24] bg-[#29110E] px-2 py-1 text-[11px] text-[#F2B8B0] cursor-pointer"
                      >
                        Confirm
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDelete(null)}
                        className="text-[11px] text-[#7D7B72] cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmDelete(asset.fullPath)}
                      aria-label={`Delete ${asset.name}`}
                      className="rounded border border-[#2A2A2A] p-1.5 text-[#7D7B72] hover:text-[#F2B8B0] cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// --- SEO OVERVIEW ---

export function SeoOverviewView({ articles }: { articles: Article[] }) {
  if (articles.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-[#2A2A2A] p-12 text-center text-xs text-[#7D7B72]">
        No articles available yet to audit SEO metadata.
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-[#1F1F1F] bg-[#0A0A0A]">
      <table className="w-full text-left text-xs">
        <thead className="border-b border-[#1F1F1F] text-[11px] uppercase tracking-wider text-[#7D7B72]">
          <tr>
            <th className="px-4 py-3 font-medium">Article</th>
            <th className="px-4 py-3 font-medium">SEO Title</th>
            <th className="px-4 py-3 font-medium">Meta Desc</th>
            <th className="px-4 py-3 font-medium">Canonical</th>
            <th className="px-4 py-3 font-medium">Image Alt</th>
            <th className="px-4 py-3 font-medium">Primary KW</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#1A1A1A]">
          {articles.map((a) => {
            const flag = (ok: boolean) =>
              ok ? (
                <CheckCircle2 className="h-3.5 w-3.5 text-[#8CE6AB]" aria-label="Present" />
              ) : (
                <AlertTriangle className="h-3.5 w-3.5 text-[#D7C492]" aria-label="Missing" />
              );
            return (
              <tr key={a.id}>
                <td className="px-4 py-3 font-medium text-[#DEDBC8]">{a.title}</td>
                <td className="px-4 py-3">{flag(Boolean(a.seoTitle?.trim()))}</td>
                <td className="px-4 py-3">{flag(Boolean(a.metaDescription?.trim()))}</td>
                <td className="px-4 py-3">{flag(Boolean(a.canonicalUrl?.trim()))}</td>
                <td className="px-4 py-3">{flag(Boolean(a.featuredImageAlt?.trim()))}</td>
                <td className="px-4 py-3">{flag(Boolean(a.primaryKeyword?.trim()))}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// --- EDITORIAL SETTINGS ---

export function EditorialSettingsView({
  actorUid,
  settings,
  onRefresh,
}: {
  actorUid: string;
  settings: EditorialSettings | null;
  onRefresh: () => Promise<void>;
}) {
  const [defaultAuthorName, setDefaultAuthorName] = useState(
    settings?.defaultAuthorName || 'Niche Synthesis Editorial Team',
  );
  const [siteOrigin, setSiteOrigin] = useState(
    settings?.siteOrigin || 'https://www.nichesynthesis.online',
  );
  const [defaultOgImage, setDefaultOgImage] = useState(settings?.defaultOgImage || '');
  const [autoReadingTimeWpm, setAutoReadingTimeWpm] = useState(
    settings?.autoReadingTimeWpm || 220,
  );
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    if (settings) {
      setDefaultAuthorName(settings.defaultAuthorName);
      setSiteOrigin(settings.siteOrigin);
      setDefaultOgImage(settings.defaultOgImage);
      setAutoReadingTimeWpm(settings.autoReadingTimeWpm);
    }
  }, [settings]);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await saveEditorialSettings(actorUid, {
        defaultAuthorName: defaultAuthorName.trim() || 'Niche Synthesis Editorial Team',
        siteOrigin: siteOrigin.trim() || 'https://www.nichesynthesis.online',
        defaultOgImage: defaultOgImage.trim(),
        autoReadingTimeWpm: Math.max(120, Math.min(400, Number(autoReadingTimeWpm) || 220)),
      });
      setMessage('Settings saved.');
      await onRefresh();
    } catch (err) {
      setMessage(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-xl rounded-2xl border border-[#1F1F1F] bg-[#0A0A0A] p-6 space-y-5">
      <div className="space-y-1">
        <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">
          Default Author Name
        </label>
        <input
          type="text"
          value={defaultAuthorName}
          onChange={(e) => setDefaultAuthorName(e.target.value)}
          className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-sm text-[#DEDBC8]"
        />
      </div>
      <div className="space-y-1">
        <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">
          Canonical Site Origin
        </label>
        <input
          type="url"
          value={siteOrigin}
          onChange={(e) => setSiteOrigin(e.target.value)}
          className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-sm text-[#DEDBC8]"
        />
      </div>
      <div className="space-y-1">
        <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">
          Default Open Graph Image URL
        </label>
        <input
          type="url"
          value={defaultOgImage}
          onChange={(e) => setDefaultOgImage(e.target.value)}
          placeholder="https://…"
          className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-sm text-[#DEDBC8]"
        />
      </div>
      <div className="space-y-1">
        <label className="text-[11px] uppercase tracking-wider text-[#7D7B72]">
          Reading Time (Words per Minute)
        </label>
        <input
          type="number"
          min={120}
          max={400}
          value={autoReadingTimeWpm}
          onChange={(e) => setAutoReadingTimeWpm(Number(e.target.value))}
          className="w-full rounded-lg border border-[#262626] bg-[#050505] px-3 py-2 text-sm text-[#DEDBC8]"
        />
      </div>
      {message && <p className="text-xs text-[#9CD8B0]">{message}</p>}
      <button
        type="button"
        disabled={saving}
        onClick={() => void handleSave()}
        className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-5 py-2 text-xs font-semibold text-[#000000] cursor-pointer"
      >
        <Save className="h-3.5 w-3.5" />
        Save Settings
      </button>
    </div>
  );
}
