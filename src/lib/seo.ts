import { CANONICAL_ORIGIN, getSafeCanonicalUrl, getSafeImageUrl } from './security';

export const SITE_ORIGIN = CANONICAL_ORIGIN;

export function buildCanonicalUrl(path: string): string {
  if (!path || path === '/') return `${SITE_ORIGIN}/`;
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return `${SITE_ORIGIN}${normalized.replace(/\/+$/, '')}`;
}

interface PageSeoOptions {
  title: string;
  description: string;
  path: string;
  canonicalUrl?: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
}

export function applyPageSeo({
  title,
  description,
  path,
  canonicalUrl: explicitCanonical,
  robots = 'index, follow',
  ogType = 'website',
  ogImage,
}: PageSeoOptions): void {
  document.title = title;
  const defaultCanonical = `${SITE_ORIGIN}${path.startsWith('/') ? path : `/${path}`}`;
  const canonicalUrl = getSafeCanonicalUrl(explicitCanonical, defaultCanonical);
  const safeOgImage = getSafeImageUrl(ogImage);

  const setMeta = (selector: string, attr: string, value: string) => {
    let el = document.querySelector(selector);
    if (!el) {
      el = document.createElement('meta');
      if (selector.includes('property=')) {
        const match = selector.match(/property="([^"]+)"/);
        if (match) el.setAttribute('property', match[1]);
      } else {
        const match = selector.match(/name="([^"]+)"/);
        if (match) el.setAttribute('name', match[1]);
      }
      document.head.appendChild(el);
    }
    el.setAttribute(attr, value);
  };

  setMeta('meta[name="description"]', 'content', description);
  setMeta('meta[name="robots"]', 'content', robots);
  setMeta('meta[property="og:type"]', 'content', ogType);
  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', canonicalUrl);
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);

  if (safeOgImage) {
    setMeta('meta[property="og:image"]', 'content', safeOgImage);
    setMeta('meta[name="twitter:image"]', 'content', safeOgImage);
  } else {
    document.querySelector('meta[property="og:image"]')?.remove();
    document.querySelector('meta[name="twitter:image"]')?.remove();
  }

  let canonical = document.querySelector('link[rel="canonical"]');
  if (!canonical) {
    canonical = document.createElement('link');
    canonical.setAttribute('rel', 'canonical');
    document.head.appendChild(canonical);
  }
  canonical.setAttribute('href', canonicalUrl);
}
