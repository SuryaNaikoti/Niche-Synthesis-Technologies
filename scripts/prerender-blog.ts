/**
 * Build-time static SEO prerender script for published blog articles and sitemap.xml.
 *
 * SECURITY:
 * - Reads ONLY publicly published rows via the Supabase REST API (anon key + RLS).
 * - Filters strictly to `status = 'published'` AND `published_at <= now`.
 * - Requires NO service-role key or admin credentials.
 * - Escapes all rendered text and validates image/canonical URLs.
 * - Generates dist/blog/<slug>/index.html with real article HTML, Open Graph metadata,
 *   Twitter metadata, canonical URL, and BlogPosting JSON-LD inside <head> + <div id="root">...</div>.
 * - Generates dist/sitemap.xml containing static public routes, category routes, and published articles only.
 * - Never prerenders /admin routes and fails safely if Supabase env vars are absent.
 */

import fs from 'node:fs/promises';
import path from 'node:path';

const SITE_ORIGIN = 'https://www.nichesynthesis.online';

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function safeHttpsUrl(raw: string | undefined | null): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed || /^(javascript|data|vbscript|blob):/i.test(trimmed)) return null;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function normalizeCanonical(raw: string | undefined | null, fallback: string): string {
  const safe = safeHttpsUrl(raw);
  if (!safe) return fallback;
  try {
    const parsed = new URL(safe);
    if (parsed.hostname === 'nichesynthesis.online') {
      parsed.hostname = 'www.nichesynthesis.online';
    }
    if (parsed.pathname.length > 1 && parsed.pathname.endsWith('/')) {
      parsed.pathname = parsed.pathname.replace(/\/+$/, '');
    }
    return parsed.toString();
  } catch {
    return fallback;
  }
}

export function renderMarkdownBlocksToSafeHtml(content: string): string {
  const lines = content.replace(/\r\n/g, '\n').split('\n');
  const out: string[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    if (!line.trim()) {
      i++;
      continue;
    }
    if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      i++;
      out.push(`<pre><code>${escapeHtml(codeLines.join('\n'))}</code></pre>`);
      continue;
    }
    const h2 = line.match(/^##\s+(.+)$/);
    if (h2) {
      out.push(`<h2>${escapeHtml(h2[1].trim())}</h2>`);
      i++;
      continue;
    }
    const h3 = line.match(/^###\s+(.+)$/);
    if (h3) {
      out.push(`<h3>${escapeHtml(h3[1].trim())}</h3>`);
      i++;
      continue;
    }
    if (line.startsWith('> ')) {
      out.push(`<blockquote>${escapeHtml(line.slice(2).trim())}</blockquote>`);
      i++;
      continue;
    }
    if (/^[-*]\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^[-*]\s+/.test(lines[i])) {
        items.push(`<li>${escapeHtml(lines[i].replace(/^[-*]\s+/, '').trim())}</li>`);
        i++;
      }
      out.push(`<ul>${items.join('')}</ul>`);
      continue;
    }
    if (/^\d+\.\s+/.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\d+\.\s+/.test(lines[i])) {
        items.push(`<li>${escapeHtml(lines[i].replace(/^\d+\.\s+/, '').trim())}</li>`);
        i++;
      }
      out.push(`<ol>${items.join('')}</ol>`);
      continue;
    }
    const para: string[] = [line.trim()];
    i++;
    while (
      i < lines.length &&
      lines[i].trim() &&
      !lines[i].startsWith('#') &&
      !lines[i].startsWith('> ') &&
      !lines[i].startsWith('```') &&
      !/^[-*]\s+/.test(lines[i]) &&
      !/^\d+\.\s+/.test(lines[i])
    ) {
      para.push(lines[i].trim());
      i++;
    }
    out.push(`<p>${escapeHtml(para.join(' '))}</p>`);
  }

  return out.join('\n');
}

interface SupabaseArticleRow {
  slug?: string;
  title?: string;
  excerpt?: string;
  content?: string;
  seo_title?: string;
  meta_description?: string;
  canonical_url?: string;
  featured_image?: string;
  featured_image_alt?: string;
  author_name?: string;
  status?: string;
  published_at?: string | null;
  updated_at?: string | null;
}

interface SupabaseCategoryRow {
  slug?: string;
}

const STATIC_ROUTES = [
  '/',
  '/about',
  '/services',
  '/services/web-application-development',
  '/services/digital-marketing',
  '/services/automation-integration',
  '/services/ai-powered-solutions',
  '/work',
  '/projects/knowtohire',
  '/projects/contech-waterproofing',
  '/projects/enviroandipr',
  '/projects/sanskrit-academy',
  '/expertise',
  '/blog',
  '/contact',
  '/privacy',
  '/terms',
];

async function readLocalEnv(): Promise<Record<string, string>> {
  const result: Record<string, string> = {};
  try {
    const raw = await fs.readFile(path.resolve(process.cwd(), '.env'), 'utf8');
    for (const line of raw.split(/\r?\n/)) {
      const m = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)=(.*)\s*$/);
      if (m) {
        result[m[1]] = m[2].trim().replace(/^["']|["']$/g, '');
      }
    }
  } catch {
    // No local .env (normal on CI/Vercel where process.env provides values)
  }
  return result;
}

async function main() {
  const localEnv = await readLocalEnv();
  const supabaseUrl = (process.env.VITE_SUPABASE_URL || localEnv.VITE_SUPABASE_URL || '')
    .trim()
    .replace(/\/+$/, '');
  const anonKey = (process.env.VITE_SUPABASE_ANON_KEY || localEnv.VITE_SUPABASE_ANON_KEY || '').trim();

  if (!supabaseUrl || !anonKey) {
    console.log('Skipping blog prerender: Supabase public env vars are not set.');
    return;
  }

  const distDir = path.resolve(process.cwd(), 'dist');
  const templatePath = path.join(distDir, 'index.html');
  const baseHtml = await fs.readFile(templatePath, 'utf8');

  const headers = {
    apikey: anonKey,
    Authorization: `Bearer ${anonKey}`,
  };

  // Fetch published articles only (RLS enforces published_at <= now())
  const nowIso = encodeURIComponent(new Date().toISOString());
  const articleEndpoint = `${supabaseUrl}/rest/v1/articles?select=slug,title,excerpt,content,seo_title,meta_description,canonical_url,featured_image,featured_image_alt,author_name,status,published_at,updated_at&status=eq.published&published_at=lte.${nowIso}&order=published_at.desc`;
  const catEndpoint = `${supabaseUrl}/rest/v1/categories?select=slug&order=name.asc`;

  const [articleRes, catRes] = await Promise.all([
    fetch(articleEndpoint, { headers }),
    fetch(catEndpoint, { headers }),
  ]);

  if (!articleRes.ok) {
    console.warn(`Blog prerender skipped: Supabase REST returned HTTP ${articleRes.status}`);
    return;
  }

  const nowMs = Date.now();
  const rows = (await articleRes.json()) as SupabaseArticleRow[];
  const categories = catRes.ok ? ((await catRes.json()) as SupabaseCategoryRow[]) : [];

  const sitemapEntries: Array<{ loc: string; lastmod?: string }> = STATIC_ROUTES.map((r) => ({
    loc: `${SITE_ORIGIN}${r}`,
  }));

  // Add valid category URLs to sitemap
  for (const cat of categories) {
    const slug = cat.slug?.trim();
    if (slug && /^[a-z0-9-]+$/.test(slug)) {
      sitemapEntries.push({ loc: `${SITE_ORIGIN}/blog/category/${slug}` });
    }
  }

  let count = 0;

  for (const row of rows) {
    const publishedAtRaw = row.published_at ?? '';
    const publishedAtMs = publishedAtRaw ? Date.parse(publishedAtRaw) : NaN;
    if (
      row.status !== 'published' ||
      !publishedAtRaw ||
      !Number.isFinite(publishedAtMs) ||
      publishedAtMs > nowMs
    ) {
      continue;
    }

    const slug = row.slug?.trim();
    const title = row.title?.trim();
    if (!slug || !title || !/^[a-z0-9-]+$/.test(slug)) continue;

    const seoTitle = row.seo_title?.trim() || `${title} | Niche Synthesis`;
    const description = row.meta_description?.trim() || row.excerpt?.trim() || title;
    const excerpt = row.excerpt?.trim() || '';
    const content = row.content || '';
    const authorName = row.author_name?.trim() || 'Niche Synthesis Editorial Team';
    const featuredImage = safeHttpsUrl(row.featured_image);
    const featuredImageAlt = row.featured_image_alt?.trim() || title;
    const updatedAtRaw = row.updated_at ?? undefined;
    const defaultCanonical = `${SITE_ORIGIN}/blog/${slug}`;
    const canonical = normalizeCanonical(row.canonical_url, defaultCanonical);

    const jsonLd = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: title,
          description,
          author: { '@type': 'Organization', name: authorName },
          publisher: {
            '@type': 'Organization',
            name: 'Niche Synthesis Technologies',
            url: `${SITE_ORIGIN}/`,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_ORIGIN}/favicon.svg`,
            },
          },
          datePublished: publishedAtRaw,
          ...(updatedAtRaw ? { dateModified: updatedAtRaw } : {}),
          mainEntityOfPage: canonical,
          url: canonical,
          ...(featuredImage ? { image: [featuredImage] } : {}),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${SITE_ORIGIN}/blog` },
            { '@type': 'ListItem', position: 3, name: title, item: canonical },
          ],
        },
      ],
    }).replace(/</g, '\\u003c');

    const headTags = [
      `<meta name="description" content="${escapeHtml(description)}" />`,
      `<meta name="robots" content="index, follow" />`,
      `<link rel="canonical" href="${escapeHtml(canonical)}" />`,
      `<meta property="og:type" content="article" />`,
      `<meta property="og:title" content="${escapeHtml(seoTitle)}" />`,
      `<meta property="og:description" content="${escapeHtml(description)}" />`,
      `<meta property="og:url" content="${escapeHtml(canonical)}" />`,
      featuredImage ? `<meta property="og:image" content="${escapeHtml(featuredImage)}" />` : '',
      `<meta name="twitter:title" content="${escapeHtml(seoTitle)}" />`,
      `<meta name="twitter:description" content="${escapeHtml(description)}" />`,
      featuredImage ? `<meta name="twitter:image" content="${escapeHtml(featuredImage)}" />` : '',
      `<script type="application/ld+json">${jsonLd}</script>`,
    ]
      .filter(Boolean)
      .join('\n    ');

    const bodyHtml = [
      `<main style="background:#000;color:#DEDBC8;min-height:100vh;padding:96px 24px;">`,
      `<article style="max-width:768px;margin:0 auto;">`,
      `<p>${escapeHtml(authorName)} · ${escapeHtml(publishedAtRaw.slice(0, 10))}</p>`,
      `<h1>${escapeHtml(title)}</h1>`,
      excerpt ? `<p>${escapeHtml(excerpt)}</p>` : '',
      featuredImage
        ? `<img src="${escapeHtml(featuredImage)}" alt="${escapeHtml(featuredImageAlt)}" />`
        : '',
      renderMarkdownBlocksToSafeHtml(content),
      `</article></main>`,
    ]
      .filter(Boolean)
      .join('\n');

    const injected = baseHtml
      .replace(/<title>.*?<\/title>/s, `<title>${escapeHtml(seoTitle)}</title>`)
      .replace(/<meta\s+name="description"[^>]*>/is, '')
      .replace(/<link\s+rel="canonical"[^>]*>/is, '')
      .replace(/<meta\s+property="og:(?:type|title|description|url|image)"[^>]*>/gis, '')
      .replace(/<meta\s+name="twitter:(?:title|description|image)"[^>]*>/gis, '')
      .replace('</head>', `    ${headTags}\n  </head>`)
      .replace('<div id="root"></div>', `<div id="root">${bodyHtml}</div>`);

    const outDir = path.join(distDir, 'blog', slug);
    await fs.mkdir(outDir, { recursive: true });
    await fs.writeFile(path.join(outDir, 'index.html'), injected, 'utf8');

    sitemapEntries.push({
      loc: canonical,
      lastmod: (updatedAtRaw || publishedAtRaw).slice(0, 10),
    });
    count++;
  }

  const sitemapXml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...sitemapEntries.map(
      (entry) =>
        `  <url><loc>${escapeHtml(entry.loc)}</loc>${entry.lastmod ? `<lastmod>${escapeHtml(entry.lastmod)}</lastmod>` : ''}</url>`,
    ),
    '</urlset>',
  ].join('\n');
  await fs.writeFile(path.join(distDir, 'sitemap.xml'), sitemapXml, 'utf8');

  console.log(
    `Prerendered ${count} published blog route(s), ${categories.length} category route(s), and updated dist/sitemap.xml.`,
  );
}

const isMain = process.argv[1]?.includes('prerender-blog');
if (isMain) {
  main().catch((err: unknown) => {
    console.warn('Prerender warning (continuing build):', err instanceof Error ? err.message : 'Unknown error');
  });
}
