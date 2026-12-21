import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Loader2 } from 'lucide-react';
import { fetchCategories, fetchPublishedArticles } from '../lib/supabase/cms';
import { getSupabaseEnvStatus } from '../lib/supabase/config';
import type { Article, Category } from '../types/cms';
import { getSafeImageUrl } from '../lib/security';
import { applyPageSeo } from '../lib/seo';

function formatDate(article: Article): string {
  if (!article.publishedAt) return '';
  const date = new Date(article.publishedAt);
  if (Number.isNaN(date.getTime())) return '';
  return new Intl.DateTimeFormat('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(date);
}

export function BlogPage() {
  const { slug: categorySlug } = useParams<{ slug?: string }>();
  const [articles, setArticles] = useState<Article[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const configured = getSupabaseEnvStatus().configured;

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    const load = async () => {
      try {
        if (!configured) {
          if (active) {
            setCategories([]);
            setArticles([]);
            setLoading(false);
          }
          return;
        }
        const cats = await fetchCategories();
        const selectedCategory = categorySlug
          ? cats.find((c) => c.slug === categorySlug)
          : undefined;
        const list = await fetchPublishedArticles(selectedCategory?.id);
        if (active) {
          setCategories(cats);
          setArticles(list);
        }
      } catch {
        if (active) {
          setError('Unable to load published articles right now.');
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [categorySlug, configured]);

  const activeCategory = categories.find((c) => c.slug === categorySlug);

  useEffect(() => {
    applyPageSeo({
      title: activeCategory
        ? `${activeCategory.name} | Niche Synthesis Journal`
        : 'Journal & Insights | Niche Synthesis',
      description:
        activeCategory?.description ||
        'Practical essays on web development, digital marketing, automation, and applied AI from Niche Synthesis Technologies.',
      path: categorySlug ? `/blog/category/${categorySlug}` : '/blog',
    });
  }, [activeCategory, categorySlug]);

  return (
    <main className="min-h-screen bg-[#000000] text-[#DEDBC8] pt-32 pb-24 px-6 md:px-12">
      <div className="mx-auto max-w-6xl space-y-14">
        <header className="max-w-3xl space-y-4">
          <p className="text-[11px] uppercase tracking-[0.26em] text-[#7D7B72]">
            Niche Synthesis Journal
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-[1.06]">
            {activeCategory ? (
              activeCategory.name
            ) : (
              <>
                Ideas for <span className="font-serif italic font-normal">modern</span> digital
                businesses.
              </>
            )}
          </h1>
          <p className="text-sm md:text-base leading-relaxed text-[#A6A396]">
            {activeCategory?.description ||
              'Research-backed perspectives on web engineering, search visibility, business automation, and practical AI.'}
          </p>
        </header>

        {categories.length > 0 && (
          <nav aria-label="Blog categories" className="flex flex-wrap gap-2">
            <Link
              to="/blog"
              className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                !categorySlug
                  ? 'border-[#DEDBC8] bg-[#DEDBC8] text-[#000000] font-semibold'
                  : 'border-[#2A2A2A] text-[#A6A396] hover:border-[#DEDBC8]/50 hover:text-[#DEDBC8]'
              }`}
            >
              All
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.id}
                to={`/blog/category/${cat.slug}`}
                className={`rounded-full border px-4 py-1.5 text-xs transition-colors ${
                  categorySlug === cat.slug
                    ? 'border-[#DEDBC8] bg-[#DEDBC8] text-[#000000] font-semibold'
                    : 'border-[#2A2A2A] text-[#A6A396] hover:border-[#DEDBC8]/50 hover:text-[#DEDBC8]'
                }`}
              >
                {cat.name}
              </Link>
            ))}
          </nav>
        )}

        {loading ? (
          <div className="flex items-center gap-2 py-12 text-sm text-[#9A978A]">
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Loading articles…</span>
          </div>
        ) : error ? (
          <div className="rounded-2xl border border-[#3D2B28] bg-[#140D0C] p-8 text-sm text-[#E5B7B0]">
            {error}
          </div>
        ) : articles.length === 0 ? (
          <div className="rounded-2xl border border-[#1F1F1F] bg-[#0B0B0B] p-12 md:p-16 text-center space-y-3">
            <p className="text-lg font-semibold text-[#DEDBC8]">No published articles yet.</p>
            <p className="text-sm text-[#8B887D] max-w-md mx-auto">
              Editorial pieces will appear here once reviewed, approved, and published through the
              Niche Synthesis CMS.
            </p>
          </div>
        ) : (
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
            {articles.map((article) => (
              <Link
                key={article.id}
                to={`/blog/${article.slug}`}
                className="group rounded-2xl border border-[#1F1F1F] bg-[#0B0B0B] overflow-hidden flex flex-col hover:border-[#3A3A3A] transition-colors"
              >
                {(() => {
                  const safeImg = getSafeImageUrl(article.featuredImage);
                  return safeImg ? (
                    <div className="aspect-[16/10] bg-[#121212] overflow-hidden">
                      <img
                        src={safeImg}
                        alt={article.featuredImageAlt || article.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null;
                })()}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-[11px] uppercase tracking-wider text-[#7D7B72]">
                      <span>{formatDate(article) || 'Journal'}</span>
                      <span>{article.readingTime || 1} min read</span>
                    </div>
                    <h2 className="text-xl font-bold leading-snug tracking-tight text-[#DEDBC8] group-hover:text-[#FFFFFF] transition-colors">
                      {article.title}
                    </h2>
                    {article.excerpt && (
                      <p className="text-xs leading-relaxed text-[#9A978A] line-clamp-3">
                        {article.excerpt}
                      </p>
                    )}
                  </div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#DEDBC8]">
                    <span>Read article</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
