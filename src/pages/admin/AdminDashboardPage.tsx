import { useCallback, useEffect, useState } from 'react';
import { Loader2, FileText, Compass, CheckCircle2, Clock } from 'lucide-react';
import { AdminLayout, type AdminSection } from '../../components/admin/AdminLayout';
import { useAdminAuth } from '../../components/admin/AdminAuthContext';
import {
  fetchAllArticlesAdmin,
  fetchCategories,
  fetchEditorialSettings,
  fetchRecentActivityAdmin,
  fetchResearchTopicsAdmin,
} from '../../lib/supabase/cms';
import type {
  ActivityLog,
  Article,
  Category,
  EditorialSettings,
  ResearchTopic,
} from '../../types/cms';
import { ArticlesManager } from './ArticlesManager';
import { ResearchTopicsManager } from './ResearchTopicsManager';
import {
  CategoriesManager,
  EditorialSettingsView,
  MediaLibraryManager,
  SeoOverviewView,
} from './CategoriesMediaSeoViews';
import { applyPageSeo } from '../../lib/seo';

export function AdminDashboardPage() {
  const { user, logout } = useAdminAuth();
  const actorUid = user?.uid || '';

  const [section, setSection] = useState<AdminSection>('overview');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [articles, setArticles] = useState<Article[]>([]);
  const [topics, setTopics] = useState<ResearchTopic[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [settings, setSettings] = useState<EditorialSettings | null>(null);
  const [activity, setActivity] = useState<ActivityLog[]>([]);
  const [pendingDraft, setPendingDraft] = useState<Partial<Article> | null>(null);

  useEffect(() => {
    applyPageSeo({
      title: 'Editorial Dashboard | Niche Synthesis',
      description: 'Private editorial CMS workspace for Niche Synthesis Technologies.',
      path: '/admin/dashboard',
      robots: 'noindex, nofollow',
    });
  }, []);

  // Gentle 30-minute idle-session logout so unattended tabs do not remain open indefinitely
  useEffect(() => {
    const IDLE_MS = 30 * 60 * 1000;
    let timer = window.setTimeout(() => {
      void logout();
    }, IDLE_MS);
    const reset = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        void logout();
      }, IDLE_MS);
    };
    const events: Array<keyof WindowEventMap> = ['pointerdown', 'keydown', 'scroll'];
    events.forEach((evt) => window.addEventListener(evt, reset, { passive: true }));
    return () => {
      window.clearTimeout(timer);
      events.forEach((evt) => window.removeEventListener(evt, reset));
    };
  }, [logout]);

  const refreshAll = useCallback(async () => {
    setError(null);
    try {
      const [a, t, c, s, log] = await Promise.all([
        fetchAllArticlesAdmin(),
        fetchResearchTopicsAdmin(),
        fetchCategories(),
        fetchEditorialSettings(),
        fetchRecentActivityAdmin(15),
      ]);
      setArticles(a);
      setTopics(t);
      setCategories(c);
      setSettings(s);
      setActivity(log);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to load editorial data from Supabase.',
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshAll();
  }, [refreshAll]);

  const stats = [
    {
      label: 'Published Articles',
      value: articles.filter((a) => a.status === 'published').length,
      icon: CheckCircle2,
    },
    {
      label: 'Drafts & Review',
      value: articles.filter((a) => a.status === 'draft' || a.status === 'review' || a.status === 'approved').length,
      icon: FileText,
    },
    {
      label: 'Research Topics',
      value: topics.length,
      icon: Compass,
    },
    {
      label: 'Categories',
      value: categories.length,
      icon: Clock,
    },
  ];

  return (
    <AdminLayout active={section} onSelect={setSection}>
      {loading ? (
        <div className="flex items-center gap-2 text-sm text-[#9A978A] py-12">
          <Loader2 className="h-4 w-4 animate-spin" />
          <span>Loading editorial workspace…</span>
        </div>
      ) : (
        <div className="space-y-6">
          {error && (
            <div className="rounded-xl border border-[#4D2923] bg-[#1B0F0D] px-4 py-3 text-xs text-[#F2B8B0]">
              {error}
            </div>
          )}

          {section === 'overview' && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;
                  return (
                    <div
                      key={stat.label}
                      className="rounded-xl border border-[#1F1F1F] bg-[#0A0A0A] p-5 space-y-2"
                    >
                      <div className="flex items-center justify-between text-[#7D7B72]">
                        <span className="text-[11px] uppercase tracking-wider">{stat.label}</span>
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <p className="text-3xl font-bold tracking-tight text-[#DEDBC8]">{stat.value}</p>
                    </div>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#1F1F1F] bg-[#0A0A0A] p-6 space-y-4">
                <h2 className="text-sm font-semibold text-[#DEDBC8]">Recent Editorial Activity</h2>
                {activity.length === 0 ? (
                  <p className="text-xs text-[#7D7B72]">
                    No editorial activity logged yet. Actions you take in this CMS will appear here.
                  </p>
                ) : (
                  <ul className="divide-y divide-[#181818]">
                    {activity.map((item) => (
                      <li key={item.id} className="py-2.5 flex items-center justify-between gap-4 text-xs">
                        <span className="text-[#DEDBC8]">{item.summary}</span>
                        <span className="text-[11px] uppercase tracking-wider text-[#6E6C64] shrink-0">
                          {item.entityType}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          )}

          {section === 'research' && (
            <ResearchTopicsManager
              actorUid={actorUid}
              topics={topics}
              onRefresh={refreshAll}
              onConvertToDraft={(draft) => {
                setPendingDraft(draft);
                setSection('articles');
              }}
            />
          )}

          {section === 'articles' && (
            <ArticlesManager
              actorUid={actorUid}
              articles={articles}
              categories={categories}
              defaultAuthorName={settings?.defaultAuthorName || 'Niche Synthesis Editorial Team'}
              initialDraft={pendingDraft}
              onClearInitialDraft={() => setPendingDraft(null)}
              onRefresh={refreshAll}
            />
          )}

          {section === 'categories' && (
            <CategoriesManager
              actorUid={actorUid}
              categories={categories}
              onRefresh={refreshAll}
            />
          )}

          {section === 'media' && <MediaLibraryManager actorUid={actorUid} articles={articles} />}

          {section === 'seo' && <SeoOverviewView articles={articles} />}

          {section === 'settings' && (
            <EditorialSettingsView
              actorUid={actorUid}
              settings={settings}
              onRefresh={refreshAll}
            />
          )}
        </div>
      )}
    </AdminLayout>
  );
}
