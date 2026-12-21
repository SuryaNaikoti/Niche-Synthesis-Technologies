import { getSupabaseClient, isSupabaseStorageEnabled } from './config';
import type {
  ActivityLog,
  Article,
  ArticleStatus,
  Category,
  EditorialSettings,
  ResearchStatus,
  ResearchTopic,
} from '../../types/cms';
import { calculateReadingTime, extractTableOfContents } from '../cms/content';

export class ConcurrencyConflictError extends Error {
  constructor(message = 'This article was updated elsewhere. Reload the latest version before saving.') {
    super(message);
    this.name = 'ConcurrencyConflictError';
  }
}

export class SlugConflictError extends Error {
  constructor(slug: string) {
    super(`Slug "${slug}" is already reserved by another article.`);
    this.name = 'SlugConflictError';
  }
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '');
}

const MIME_EXTENSIONS: Record<string, string[]> = {
  'image/jpeg': ['jpg', 'jpeg'],
  'image/png': ['png'],
  'image/webp': ['webp'],
  'image/avif': ['avif'],
};
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024;
const LIBRARY_BUCKET = 'editorial-library';
const PUBLISHED_BUCKET = 'editorial-published';

function validateImageFile(file: File): string {
  const allowedExts = MIME_EXTENSIONS[file.type];
  if (!allowedExts) {
    throw new Error('Only JPEG, PNG, WebP, and AVIF images are allowed.');
  }
  if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
    throw new Error('Image must be between 1 byte and 5 MB.');
  }
  const rawExt = file.name.split('.').pop()?.toLowerCase() || '';
  const safeExt = allowedExts.includes(rawExt) ? rawExt : allowedExts[0];
  const baseName =
    file.name
      .replace(/\.[^.]+$/, '')
      .replace(/[^a-zA-Z0-9_-]/g, '-')
      .replace(/-+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60)
      .toLowerCase() || 'image';
  return `${Date.now()}-${baseName}.${safeExt}`;
}

function requireClient() {
  const client = getSupabaseClient();
  if (!client) {
    throw new Error('Supabase is not configured. Check your environment variables.');
  }
  return client;
}

// --- Row <-> Domain mappers ---

function mapArticle(row: Record<string, unknown>): Article {
  return {
    id: String(row.id),
    title: String(row.title ?? ''),
    slug: String(row.slug ?? ''),
    excerpt: String(row.excerpt ?? ''),
    content: String(row.content ?? ''),
    categoryId: row.category_id ? String(row.category_id) : '',
    tags: Array.isArray(row.tags) ? (row.tags as string[]) : [],
    primaryKeyword: String(row.primary_keyword ?? ''),
    secondaryKeywords: Array.isArray(row.secondary_keywords) ? (row.secondary_keywords as string[]) : [],
    shortTailKeywords: Array.isArray(row.short_tail_keywords) ? (row.short_tail_keywords as string[]) : [],
    longTailKeywords: Array.isArray(row.long_tail_keywords) ? (row.long_tail_keywords as string[]) : [],
    searchIntent: String(row.search_intent ?? ''),
    seoTitle: String(row.seo_title ?? ''),
    metaDescription: String(row.meta_description ?? ''),
    canonicalUrl: String(row.canonical_url ?? ''),
    featuredImage: String(row.featured_image ?? ''),
    featuredImageAlt: String(row.featured_image_alt ?? ''),
    authorName: String(row.author_name ?? 'Niche Synthesis Editorial Team'),
    status: (row.status as ArticleStatus) || 'draft',
    version: typeof row.version === 'number' ? row.version : 1,
    createdAt: row.created_at ? String(row.created_at) : null,
    updatedAt: row.updated_at ? String(row.updated_at) : null,
    publishedAt: row.published_at ? String(row.published_at) : null,
    readingTime: typeof row.reading_time === 'number' ? row.reading_time : 1,
    tableOfContents: Array.isArray(row.table_of_contents) ? (row.table_of_contents as Article['tableOfContents']) : [],
    internalLinks: Array.isArray(row.internal_links) ? (row.internal_links as Article['internalLinks']) : [],
    externalSources: Array.isArray(row.external_sources) ? (row.external_sources as Article['externalSources']) : [],
    faq: Array.isArray(row.faq) ? (row.faq as Article['faq']) : [],
    socialContent: (row.social_content as Article['socialContent']) || {},
  };
}

function mapCategory(row: Record<string, unknown>): Category {
  return {
    id: String(row.id),
    name: String(row.name ?? ''),
    slug: String(row.slug ?? ''),
    description: String(row.description ?? ''),
    createdAt: row.created_at ? String(row.created_at) : null,
  };
}

function mapResearch(row: Record<string, unknown>): ResearchTopic {
  return {
    id: String(row.id),
    title: String(row.title ?? ''),
    description: String(row.description ?? ''),
    category: String(row.category ?? ''),
    proposedKeywords: Array.isArray(row.proposed_keywords) ? (row.proposed_keywords as string[]) : [],
    searchIntent: String(row.search_intent ?? ''),
    opportunityScore: typeof row.opportunity_score === 'number' ? row.opportunity_score : 50,
    researchSources: Array.isArray(row.research_sources) ? (row.research_sources as ResearchTopic['researchSources']) : [],
    audienceQuestions: Array.isArray(row.audience_questions) ? (row.audience_questions as string[]) : [],
    trendSignals: Array.isArray(row.trend_signals) ? (row.trend_signals as string[]) : [],
    editorialNotes: String(row.editorial_notes ?? ''),
    status: (row.status as ResearchStatus) || 'new',
    createdAt: row.created_at ? String(row.created_at) : null,
    updatedAt: row.updated_at ? String(row.updated_at) : null,
  };
}

function mapSettings(row: Record<string, unknown>): EditorialSettings {
  return {
    id: String(row.id),
    defaultAuthorName: String(row.default_author_name ?? 'Niche Synthesis Editorial Team'),
    siteOrigin: String(row.site_origin ?? 'https://www.nichesynthesis.online'),
    defaultOgImage: String(row.default_og_image ?? ''),
    autoReadingTimeWpm: typeof row.auto_reading_time_wpm === 'number' ? row.auto_reading_time_wpm : 220,
    updatedAt: row.updated_at ? String(row.updated_at) : null,
  };
}

function mapActivity(row: Record<string, unknown>): ActivityLog {
  return {
    id: String(row.id),
    action: String(row.action ?? ''),
    entityType: (row.entity_type as ActivityLog['entityType']) || 'article',
    entityId: row.entity_id ? String(row.entity_id) : undefined,
    summary: String(row.summary ?? ''),
    actorUid: String(row.actor_uid ?? ''),
    createdAt: row.created_at ? String(row.created_at) : null,
  };
}

// --- Activity Log ---

export async function logActivity(
  actorUid: string,
  entry: Omit<ActivityLog, 'id' | 'actorUid' | 'createdAt'>,
): Promise<void> {
  const client = getSupabaseClient();
  if (!client) return;
  try {
    const { error } = await client.from('activity_logs').insert({
      action: entry.action,
      entity_type: entry.entityType,
      entity_id: entry.entityId ?? null,
      summary: entry.summary,
      actor_uid: actorUid,
    });
    if (error) {
      console.warn('[CMS] Audit log write failed:', error.code || 'unknown');
    }
  } catch {
    console.warn('[CMS] Audit log write failed unexpectedly.');
  }
}

// --- PUBLIC READS (RLS enforces published-only + published_at <= now()) ---

export async function fetchPublishedArticles(categoryId?: string): Promise<Article[]> {
  const client = getSupabaseClient();
  if (!client) return [];

  let query = client
    .from('articles')
    .select('*')
    .eq('status', 'published')
    .lte('published_at', new Date().toISOString())
    .order('published_at', { ascending: false });

  if (categoryId) {
    query = query.eq('category_id', categoryId);
  }

  const { data, error } = await query;
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => mapArticle(row as Record<string, unknown>));
}

export async function fetchPublishedArticleBySlug(slug: string): Promise<Article | null> {
  const client = getSupabaseClient();
  if (!client) return null;

  const { data, error } = await client
    .from('articles')
    .select('*')
    .eq('status', 'published')
    .eq('slug', slug)
    .lte('published_at', new Date().toISOString())
    .maybeSingle();

  if (error) throw new Error(error.message);
  return data ? mapArticle(data as Record<string, unknown>) : null;
}

export async function fetchCategories(): Promise<Category[]> {
  const client = getSupabaseClient();
  if (!client) return [];
  const { data, error } = await client.from('categories').select('*').order('name', { ascending: true });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => mapCategory(row as Record<string, unknown>));
}

// --- ADMIN CRUD ---

export async function fetchAllArticlesAdmin(): Promise<Article[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('articles')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => mapArticle(row as Record<string, unknown>));
}

export async function fetchArticleByIdAdmin(id: string): Promise<Article | null> {
  const client = requireClient();
  const { data, error } = await client.from('articles').select('*').eq('id', id).maybeSingle();
  if (error) throw new Error(error.message);
  return data ? mapArticle(data as Record<string, unknown>) : null;
}

export async function saveArticleAdmin(
  actorUid: string,
  payload: Partial<Article> & { title: string; slug: string },
  existingId?: string,
  expectedVersion?: number,
): Promise<{ id: string; version: number; status: ArticleStatus; slug: string }> {
  const client = requireClient();
  const cleanSlug = slugify(payload.slug || payload.title);
  if (!cleanSlug) throw new Error('A valid URL slug is required.');

  const status: ArticleStatus = payload.status || 'draft';
  const content = payload.content || '';

  const dbPayload: Record<string, unknown> = {
    title: payload.title.trim(),
    slug: cleanSlug,
    excerpt: (payload.excerpt || '').trim(),
    content,
    category_id: payload.categoryId || null,
    tags: payload.tags || [],
    primary_keyword: (payload.primaryKeyword || '').trim(),
    secondary_keywords: payload.secondaryKeywords || [],
    short_tail_keywords: payload.shortTailKeywords || [],
    long_tail_keywords: payload.longTailKeywords || [],
    search_intent: (payload.searchIntent || '').trim(),
    seo_title: (payload.seoTitle || '').trim(),
    meta_description: (payload.metaDescription || '').trim(),
    canonical_url: (payload.canonicalUrl || '').trim(),
    featured_image: (payload.featuredImage || '').trim(),
    featured_image_alt: (payload.featuredImageAlt || '').trim(),
    author_name: (payload.authorName || 'Niche Synthesis Editorial Team').trim(),
    status,
    reading_time: calculateReadingTime(content),
    table_of_contents: extractTableOfContents(content),
    internal_links: payload.internalLinks || [],
    external_sources: payload.externalSources || [],
    faq: payload.faq || [],
    social_content: payload.socialContent || {},
  };

  if (existingId) {
    if (status === 'published') {
      if (!dbPayload.seo_title || !dbPayload.meta_description || !dbPayload.category_id || !content.trim()) {
        throw new Error(
          'Publishing requires a title, slug, content, category, SEO title, and meta description.',
        );
      }
      dbPayload.published_at = payload.publishedAt || new Date().toISOString();
    }

    let query = client.from('articles').update(dbPayload).eq('id', existingId);
    if (typeof expectedVersion === 'number') {
      query = query.eq('version', expectedVersion);
    }

    const { data, error } = await query.select('id, version, status, slug').maybeSingle();
    if (error) {
      if (error.code === '23505') throw new SlugConflictError(cleanSlug);
      throw new Error(error.message);
    }
    if (!data) {
      throw new ConcurrencyConflictError();
    }

    await logActivity(actorUid, {
      action: status === 'published' ? 'article_published' : 'article_updated',
      entityType: 'article',
      entityId: existingId,
      summary: `${status === 'published' ? 'Published' : 'Updated'} article "${dbPayload.title}"`,
    });

    return {
      id: String(data.id),
      version: Number(data.version),
      status: data.status as ArticleStatus,
      slug: String(data.slug),
    };
  }

  if (status !== 'draft' && status !== 'research') {
    throw new Error('New articles must be created as drafts or research before review and publishing.');
  }

  const { data, error } = await client
    .from('articles')
    .insert(dbPayload)
    .select('id, version, status, slug')
    .single();

  if (error) {
    if (error.code === '23505') throw new SlugConflictError(cleanSlug);
    throw new Error(error.message);
  }

  await logActivity(actorUid, {
    action: 'article_created',
    entityType: 'article',
    entityId: String(data.id),
    summary: `Created draft "${dbPayload.title}"`,
  });

  return {
    id: String(data.id),
    version: Number(data.version),
    status: data.status as ArticleStatus,
    slug: String(data.slug),
  };
}

export async function deleteArticleAdmin(actorUid: string, id: string, title: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('articles').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'article_deleted',
    entityType: 'article',
    entityId: id,
    summary: `Deleted article "${title}"`,
  });
}

// --- RESEARCH TOPICS ---

export async function fetchResearchTopicsAdmin(): Promise<ResearchTopic[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('research_topics')
    .select('*')
    .order('updated_at', { ascending: false });
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => mapResearch(row as Record<string, unknown>));
}

export async function saveResearchTopicAdmin(
  actorUid: string,
  payload: Partial<ResearchTopic> & { title: string },
  existingId?: string,
): Promise<string> {
  const client = requireClient();
  const status: ResearchStatus = payload.status || 'new';
  const dbPayload = {
    title: payload.title.trim(),
    description: (payload.description || '').trim(),
    category: (payload.category || '').trim(),
    proposed_keywords: payload.proposedKeywords || [],
    search_intent: (payload.searchIntent || '').trim(),
    opportunity_score: Math.max(0, Math.min(100, Number(payload.opportunityScore) || 0)),
    research_sources: payload.researchSources || [],
    audience_questions: payload.audienceQuestions || [],
    trend_signals: payload.trendSignals || [],
    editorial_notes: (payload.editorialNotes || '').trim(),
    status,
    updated_at: new Date().toISOString(),
  };

  if (existingId) {
    const { error } = await client.from('research_topics').update(dbPayload).eq('id', existingId);
    if (error) throw new Error(error.message);
    await logActivity(actorUid, {
      action: 'research_updated',
      entityType: 'research',
      entityId: existingId,
      summary: `Updated research topic "${dbPayload.title}" (${status})`,
    });
    return existingId;
  }

  const { data, error } = await client
    .from('research_topics')
    .insert(dbPayload)
    .select('id')
    .single();
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'research_created',
    entityType: 'research',
    entityId: String(data.id),
    summary: `Added research topic "${dbPayload.title}"`,
  });
  return String(data.id);
}

export async function deleteResearchTopicAdmin(
  actorUid: string,
  id: string,
  title: string,
): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('research_topics').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'research_deleted',
    entityType: 'research',
    entityId: id,
    summary: `Deleted research topic "${title}"`,
  });
}

// --- CATEGORIES ---

export async function saveCategoryAdmin(
  actorUid: string,
  payload: { name: string; slug: string; description: string },
  existingId?: string,
): Promise<string> {
  const client = requireClient();
  const cleanSlug = slugify(payload.slug || payload.name);
  if (!cleanSlug) throw new Error('Category slug is required.');
  const dbPayload = {
    name: payload.name.trim(),
    slug: cleanSlug,
    description: payload.description.trim(),
  };
  if (existingId) {
    const { error } = await client.from('categories').update(dbPayload).eq('id', existingId);
    if (error) throw new Error(error.message);
    return existingId;
  }
  const { data, error } = await client
    .from('categories')
    .insert(dbPayload)
    .select('id')
    .single();
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'category_created',
    entityType: 'category',
    entityId: String(data.id),
    summary: `Created category "${dbPayload.name}"`,
  });
  return String(data.id);
}

export async function deleteCategoryAdmin(actorUid: string, id: string, name: string): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('categories').delete().eq('id', id);
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'category_deleted',
    entityType: 'category',
    entityId: id,
    summary: `Deleted category "${name}"`,
  });
}

// --- EDITORIAL SETTINGS ---

export async function fetchEditorialSettings(): Promise<EditorialSettings | null> {
  const client = requireClient();
  const { data, error } = await client
    .from('editorial_settings')
    .select('*')
    .eq('id', 'global')
    .maybeSingle();
  if (error) throw new Error(error.message);
  return data ? mapSettings(data as Record<string, unknown>) : null;
}

export async function saveEditorialSettings(
  actorUid: string,
  settings: Omit<EditorialSettings, 'id' | 'updatedAt'>,
): Promise<void> {
  const client = requireClient();
  const { error } = await client.from('editorial_settings').upsert({
    id: 'global',
    default_author_name: settings.defaultAuthorName,
    site_origin: settings.siteOrigin,
    default_og_image: settings.defaultOgImage,
    auto_reading_time_wpm: settings.autoReadingTimeWpm,
    updated_at: new Date().toISOString(),
  });
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'settings_updated',
    entityType: 'settings',
    entityId: 'global',
    summary: 'Updated editorial settings',
  });
}

// --- ACTIVITY LOGS ---

export async function fetchRecentActivityAdmin(max = 20): Promise<ActivityLog[]> {
  const client = requireClient();
  const { data, error } = await client
    .from('activity_logs')
    .select('*')
    .order('created_at', { ascending: false })
    .limit(max);
  if (error) throw new Error(error.message);
  return (data ?? []).map((row) => mapActivity(row as Record<string, unknown>));
}

// --- OPTIONAL MEDIA STORAGE (disabled unless VITE_ENABLE_SUPABASE_STORAGE=true) ---

export function isMediaStorageConfigured(): boolean {
  return isSupabaseStorageEnabled();
}

function requireStorage() {
  const client = requireClient();
  if (!isSupabaseStorageEnabled()) {
    throw new Error('Media storage is not configured. Image uploads are temporarily unavailable.');
  }
  return client;
}

export interface PrivateMediaAsset {
  name: string;
  fullPath: string;
  previewUrl: string;
}

export async function uploadPrivateLibraryImage(
  actorUid: string,
  file: File,
): Promise<PrivateMediaAsset> {
  const client = requireStorage();
  const safeName = validateImageFile(file);
  const { error } = await client.storage.from(LIBRARY_BUCKET).upload(safeName, file, {
    contentType: file.type,
    upsert: false,
  });
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'media_uploaded',
    entityType: 'media',
    summary: `Uploaded private library image "${safeName}"`,
  });
  return { name: safeName, fullPath: safeName, previewUrl: URL.createObjectURL(file) };
}

export async function listPrivateLibraryImages(): Promise<PrivateMediaAsset[]> {
  const client = requireStorage();
  const { data, error } = await client.storage.from(LIBRARY_BUCKET).list('', { limit: 100 });
  if (error) throw new Error(error.message);
  const items = await Promise.all(
    (data ?? []).map(async (item) => {
      const { data: blob, error: dlErr } = await client.storage
        .from(LIBRARY_BUCKET)
        .download(item.name);
      if (dlErr || !blob) return null;
      return {
        name: item.name,
        fullPath: item.name,
        previewUrl: URL.createObjectURL(blob),
      };
    }),
  );
  return items.filter((x): x is PrivateMediaAsset => x !== null).reverse();
}

export async function promoteLibraryImageToPublished(
  actorUid: string,
  libraryFullPath: string,
  articleId: string,
  removePrivateCopy = false,
): Promise<{ fullPath: string; publicUrl: string }> {
  const client = requireStorage();
  const { data: blob, error: dlErr } = await client.storage
    .from(LIBRARY_BUCKET)
    .download(libraryFullPath);
  if (dlErr || !blob) throw new Error(dlErr?.message || 'Unable to read private library asset.');

  const targetPath = `${articleId}/${libraryFullPath.split('/').pop() || `image-${Date.now()}.webp`}`;
  const { error: upErr } = await client.storage.from(PUBLISHED_BUCKET).upload(targetPath, blob, {
    contentType: blob.type || 'image/webp',
    upsert: true,
  });
  if (upErr) throw new Error(upErr.message);

  const { data: pub } = client.storage.from(PUBLISHED_BUCKET).getPublicUrl(targetPath);

  if (removePrivateCopy) {
    await client.storage.from(LIBRARY_BUCKET).remove([libraryFullPath]);
  }

  await logActivity(actorUid, {
    action: 'media_promoted',
    entityType: 'media',
    entityId: articleId,
    summary: `Promoted "${targetPath}" to published storage`,
  });

  return { fullPath: targetPath, publicUrl: pub.publicUrl };
}

export async function deleteEditorialImage(actorUid: string, fullPath: string): Promise<void> {
  const client = requireStorage();
  const { error } = await client.storage.from(LIBRARY_BUCKET).remove([fullPath]);
  if (error) throw new Error(error.message);
  await logActivity(actorUid, {
    action: 'media_deleted',
    entityType: 'media',
    summary: `Deleted editorial asset "${fullPath}"`,
  });
}
