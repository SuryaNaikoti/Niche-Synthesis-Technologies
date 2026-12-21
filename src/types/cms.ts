export type ArticleStatus =
  | 'research'
  | 'draft'
  | 'review'
  | 'approved'
  | 'published'
  | 'archived';

export type ResearchStatus =
  | 'new'
  | 'evaluating'
  | 'approved'
  | 'converted'
  | 'archived';

export interface ArticleFaqItem {
  question: string;
  answer: string;
}

export interface ArticleLinkItem {
  label: string;
  url: string;
}

export interface ArticleTocItem {
  id: string;
  level: 2 | 3;
  text: string;
}

export interface ArticleSocialContent {
  linkedin?: string;
  twitter?: string;
  instagram?: string;
}

export interface Article {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string; // Structured Markdown-like text (zero arbitrary HTML)
  categoryId: string;
  tags: string[];
  primaryKeyword: string;
  secondaryKeywords: string[];
  shortTailKeywords: string[];
  longTailKeywords: string[];
  searchIntent: string;
  seoTitle: string;
  metaDescription: string;
  canonicalUrl: string;
  featuredImage: string;
  featuredImageAlt: string;
  authorName: string;
  status: ArticleStatus;
  version?: number;
  createdAt: string | null;
  updatedAt: string | null;
  publishedAt: string | null;
  readingTime: number;
  tableOfContents: ArticleTocItem[];
  internalLinks: ArticleLinkItem[];
  externalSources: ArticleLinkItem[];
  faq: ArticleFaqItem[];
  socialContent: ArticleSocialContent;
}

export interface ResearchSource {
  type: 'reddit' | 'x' | 'google_trends' | 'official_docs' | 'web';
  title: string;
  url: string;
  note?: string;
}

export interface ResearchTopic {
  id: string;
  title: string;
  description: string;
  category: string;
  proposedKeywords: string[];
  searchIntent: string;
  opportunityScore: number; // 0-100
  researchSources: ResearchSource[];
  audienceQuestions: string[];
  trendSignals: string[];
  editorialNotes: string;
  status: ResearchStatus;
  createdAt: string | null;
  updatedAt: string | null;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  createdAt: string | null;
}

export interface EditorialSettings {
  id: string;
  defaultAuthorName: string;
  siteOrigin: string;
  defaultOgImage: string;
  autoReadingTimeWpm: number;
  updatedAt: string | null;
}

export interface ActivityLog {
  id: string;
  action: string;
  entityType: 'article' | 'research' | 'category' | 'media' | 'settings' | 'auth';
  entityId?: string;
  summary: string;
  actorUid: string;
  createdAt: string | null;
}

export const ARTICLE_STATUS_LABELS: Record<ArticleStatus, string> = {
  research: 'Research',
  draft: 'Draft',
  review: 'Pending Review',
  approved: 'Approved',
  published: 'Published',
  archived: 'Archived',
};

export const ARTICLE_STATUS_TRANSITIONS: Record<ArticleStatus, ArticleStatus[]> = {
  research: ['draft', 'archived'],
  draft: ['review', 'archived'],
  review: ['draft', 'approved', 'archived'],
  approved: ['published', 'draft', 'archived'],
  published: ['draft', 'approved', 'archived'],
  archived: ['draft'],
};
