import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Loader2 } from 'lucide-react';
import {
  fetchPublishedArticleBySlug,
  fetchPublishedArticles,
} from '../lib/supabase/cms';
import type { Article } from '../types/cms';
import { SafeContentRenderer } from '../components/admin/SafeContentRenderer';
import { CANONICAL_ORIGIN, getSafeCanonicalUrl, getSafeImageUrl } from '../lib/security';
import { applyPageSeo } from '../lib/seo';

export function BlogArticlePage() {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);
  const [related, setRelated] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let active = true;
    setLoading(true);
    const load = async () => {
      if (!slug) {
        if (active) setLoading(false);
        return;
      }
      try {
        const found = await fetchPublishedArticleBySlug(slug);
        if (!active) return;
        setArticle(found);
        if (found) {
          const all = await fetchPublishedArticles(found.categoryId || undefined);
          if (active) {
            setRelated(all.filter((a) => a.id !== found.id).slice(0, 3));
          }
        }
      } catch {
        if (active) setArticle(null);
      } finally {
        if (active) setLoading(false);
      }
    };
    void load();
    return () => {
      active = false;
    };
  }, [slug]);

  useEffect(() => {
    if (!article) {
      applyPageSeo({
        title: 'Article Not Found | Niche Synthesis',
        description: 'The requested article could not be found.',
        path: slug ? `/blog/${slug}` : '/blog',
      });
      return;
    }

    const safeImage = getSafeImageUrl(article.featuredImage) || undefined;
    const defaultCanonical = `${CANONICAL_ORIGIN}/blog/${article.slug}`;
    const canonical = getSafeCanonicalUrl(article.canonicalUrl, defaultCanonical);

    applyPageSeo({
      title: article.seoTitle || `${article.title} | Niche Synthesis`,
      description: article.metaDescription || article.excerpt || article.title,
      path: `/blog/${article.slug}`,
      canonicalUrl: canonical,
      ogType: 'article',
      ogImage: safeImage,
    });

    // Inject BlogPosting + BreadcrumbList JSON-LD safely via textContent
    const scriptId = 'ns-blog-posting-jsonld';
    document.getElementById(scriptId)?.remove();
    const script = document.createElement('script');
    script.id = scriptId;
    script.type = 'application/ld+json';
    script.textContent = JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'BlogPosting',
          headline: article.title,
          description: article.metaDescription || article.excerpt,
          author: {
            '@type': 'Organization',
            name: article.authorName || 'Niche Synthesis Editorial Team',
          },
          publisher: {
            '@type': 'Organization',
            name: 'Niche Synthesis Technologies',
            url: `${CANONICAL_ORIGIN}/`,
            logo: {
              '@type': 'ImageObject',
              url: `${CANONICAL_ORIGIN}/favicon.svg`,
            },
          },
          datePublished: article.publishedAt ?? undefined,
          dateModified: article.updatedAt ?? undefined,
          mainEntityOfPage: canonical,
          url: canonical,
          ...(safeImage ? { image: [safeImage] } : {}),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${CANONICAL_ORIGIN}/` },
            { '@type': 'ListItem', position: 2, name: 'Blog', item: `${CANONICAL_ORIGIN}/blog` },
            { '@type': 'ListItem', position: 3, name: article.title, item: canonical },
          ],
        },
      ],
    });
    document.head.appendChild(script);

    return () => {
      document.getElementById(scriptId)?.remove();
    };
  }, [article, slug]);

  if (loading) {
    return (
      <main className="min-h-screen bg-[#000000] text-[#DEDBC8] pt-36 pb-24 px-6 flex justify-center">
        <div className="flex items-center gap-2 text-sm text-[#9A978A]">
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
          <span>Loading article…</span>
        </div>
      </main>
    );
  }

  if (!article) {
    return (
      <main className="min-h-screen bg-[#000000] text-[#DEDBC8] pt-36 pb-24 px-6">
        <div className="mx-auto max-w-xl text-center space-y-5">
          <p className="text-xs uppercase tracking-[0.22em] text-[#7D7B72]">404</p>
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Article not found.</h1>
          <p className="text-sm text-[#9A978A]">
            This article may be unpublished, archived, or the link may be incorrect.
          </p>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 rounded-full bg-[#DEDBC8] px-5 py-2.5 text-xs font-semibold text-[#000000]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Journal
          </Link>
        </div>
      </main>
    );
  }

  const publishedDate = article.publishedAt
    ? new Intl.DateTimeFormat('en-IN', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(new Date(article.publishedAt))
    : '';

  return (
    <main className="min-h-screen bg-[#000000] text-[#DEDBC8] pt-32 pb-24 px-6 md:px-12">
      <article className="mx-auto max-w-4xl space-y-12">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#7D7B72]">
          <Link to="/" className="hover:text-[#DEDBC8]">Home</Link>
          <span>/</span>
          <Link to="/blog" className="hover:text-[#DEDBC8]">Blog</Link>
          <span>/</span>
          <span className="text-[#A6A396] truncate">{article.title}</span>
        </nav>

        <header className="space-y-5">
          <div className="flex flex-wrap items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-[#7D7B72]">
            {publishedDate && <span>{publishedDate}</span>}
            <span>·</span>
            <span>{article.readingTime || 1} min read</span>
            <span>·</span>
            <span>{article.authorName || 'Niche Synthesis Editorial Team'}</span>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight leading-[1.1]">
            {article.title}
          </h1>
          {article.excerpt && (
            <p className="text-base md:text-lg leading-relaxed text-[#A6A396]">
              {article.excerpt}
            </p>
          )}
        </header>

        {(() => {
          const safeImg = getSafeImageUrl(article.featuredImage);
          return safeImg ? (
            <div className="aspect-[16/9] rounded-2xl overflow-hidden border border-[#1F1F1F] bg-[#0B0B0B]">
              <img
                src={safeImg}
                alt={article.featuredImageAlt || article.title}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null;
        })()}

        {article.tableOfContents && article.tableOfContents.length > 0 && (
          <aside className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-6 space-y-3">
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#7D7B72]">Contents</p>
            <ul className="space-y-1.5 text-sm">
              {article.tableOfContents.map((item) => (
                <li key={item.id} className={item.level === 3 ? 'pl-4 text-xs text-[#9A978A]' : 'text-[#DEDBC8]'}>
                  <a href={`#${item.id}`} className="hover:underline">
                    {item.text}
                  </a>
                </li>
              ))}
            </ul>
          </aside>
        )}

        <SafeContentRenderer content={article.content} />

        {article.faq && article.faq.length > 0 && (
          <section className="border-t border-[#1F1F1F] pt-10 space-y-5">
            <h2 className="text-2xl font-bold tracking-tight text-[#DEDBC8]">Frequently Asked Questions</h2>
            <div className="space-y-4">
              {article.faq.map((item, idx) => (
                <div key={idx} className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-5 space-y-2">
                  <h3 className="text-base font-semibold text-[#DEDBC8]">{item.question}</h3>
                  <p className="text-sm leading-relaxed text-[#9A978A]">{item.answer}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {related.length > 0 && (
          <section className="border-t border-[#1F1F1F] pt-10 space-y-5">
            <h2 className="text-xl font-bold tracking-tight text-[#DEDBC8]">Related Articles</h2>
            <div className="grid gap-4 md:grid-cols-3">
              {related.map((item) => (
                <Link
                  key={item.id}
                  to={`/blog/${item.slug}`}
                  className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-4 hover:border-[#3A3A3A] transition-colors space-y-2"
                >
                  <p className="text-sm font-semibold text-[#DEDBC8]">{item.title}</p>
                  <p className="text-[11px] text-[#7D7B72]">{item.readingTime || 1} min read</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </main>
  );
}
