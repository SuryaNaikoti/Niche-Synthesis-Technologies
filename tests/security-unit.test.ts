import assert from 'node:assert/strict';
import fs from 'node:fs';
import { describe, it } from 'node:test';
import { CANONICAL_ORIGIN, getSafeCanonicalUrl, getSafeImageUrl } from '../src/lib/security.ts';
import { calculateReadingTime, extractTableOfContents, parseSafeBlocks } from '../src/lib/cms/content.ts';
import { ARTICLE_STATUS_TRANSITIONS } from '../src/types/cms.ts';
import { escapeHtml, renderMarkdownBlocksToSafeHtml } from '../scripts/prerender-blog.ts';

describe('URL sanitization and www canonical standardization', () => {
  it('uses https://www.nichesynthesis.online as canonical origin', () => {
    assert.equal(CANONICAL_ORIGIN, 'https://www.nichesynthesis.online');
  });

  it('rejects javascript:, data:, vbscript:, blob:, and protocol-relative image URLs', () => {
    assert.equal(getSafeImageUrl('javascript:alert(1)'), null);
    assert.equal(getSafeImageUrl('data:image/svg+xml,<svg onload=alert(1)>'), null);
    assert.equal(getSafeImageUrl('vbscript:msgbox(1)'), null);
    assert.equal(getSafeImageUrl('blob:https://example.com/123'), null);
    assert.equal(getSafeImageUrl('//evil.example/image.png'), null);
    assert.equal(getSafeImageUrl('http://insecure.example/image.png'), null);
  });

  it('permits https://, root-relative paths, and local emulator http URLs', () => {
    assert.equal(
      getSafeImageUrl('https://demo.supabase.co/storage/v1/object/public/editorial-published/img.webp'),
      'https://demo.supabase.co/storage/v1/object/public/editorial-published/img.webp',
    );
    assert.equal(getSafeImageUrl('/images/cover.webp'), '/images/cover.webp');
    assert.equal(getSafeImageUrl('http://127.0.0.1:9199/img.png'), 'http://127.0.0.1:9199/img.png');
  });

  it('normalizes non-www canonicals to www, strips tracking params and trailing slashes', () => {
    const fallback = 'https://www.nichesynthesis.online/blog/test-post';
    assert.equal(getSafeCanonicalUrl('javascript:alert(1)', fallback), fallback);
    assert.equal(getSafeCanonicalUrl('http://example.com/post', fallback), fallback);
    assert.equal(
      getSafeCanonicalUrl('https://nichesynthesis.online/blog/custom-canonical/?utm_source=x&fbclid=123', fallback),
      'https://www.nichesynthesis.online/blog/custom-canonical',
    );
    assert.equal(
      getSafeCanonicalUrl('https://www.nichesynthesis.online/blog/custom-canonical', fallback),
      'https://www.nichesynthesis.online/blog/custom-canonical',
    );
  });
});

describe('robots.txt and sitemap.xml consistency', () => {
  it('robots.txt points to www sitemap and disallows /admin', () => {
    const robots = fs.readFileSync('public/robots.txt', 'utf8');
    assert.ok(robots.includes('Disallow: /admin'));
    assert.ok(robots.includes('Sitemap: https://www.nichesynthesis.online/sitemap.xml'));
    assert.ok(!robots.includes('https://nichesynthesis.online/'));
  });

  it('sitemap.xml contains only www HTTPS URLs, no /admin, and no duplicates', () => {
    const xml = fs.readFileSync('public/sitemap.xml', 'utf8');
    const locs = [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1]);
    assert.ok(locs.length >= 17);
    assert.equal(new Set(locs).size, locs.length, 'Duplicate URLs found in sitemap.xml');
    for (const loc of locs) {
      assert.ok(loc.startsWith('https://www.nichesynthesis.online/'), `Non-www URL in sitemap: ${loc}`);
      assert.ok(!loc.includes('/admin'), `Admin URL leaked into sitemap: ${loc}`);
    }
  });
});

describe('Prerender HTML escaping & block safety', () => {
  it('escapes raw HTML/script payloads inside prerendered article content', () => {
    const escaped = escapeHtml('<script>alert("x")</script> & \'test\'');
    assert.equal(escaped, '&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; &#39;test&#39;');

    const html = renderMarkdownBlocksToSafeHtml(
      '## Hello <script>alert(1)</script>\n\nParagraph with <img src=x onerror=alert(1)>',
    );
    assert.ok(!html.includes('<script>'));
    assert.ok(!html.includes('<img src=x'));
    assert.ok(html.includes('<h2>Hello &lt;script&gt;alert(1)&lt;/script&gt;</h2>'));
  });

  it('parses structured Markdown-like blocks and extracts TOC accurately', () => {
    const md = '## Intro\n\nSome text here.\n\n### Subheading\n\n- Item one\n- Item two';
    const blocks = parseSafeBlocks(md);
    assert.equal(blocks.length, 4);
    assert.equal(blocks[0].type, 'h2');
    assert.equal(blocks[3].type, 'ul');

    const toc = extractTableOfContents(md);
    assert.equal(toc.length, 2);
    assert.equal(toc[0].id, 'intro');
    assert.equal(toc[1].level, 3);
    assert.equal(calculateReadingTime(md), 1);
  });
});

describe('Editorial workflow state machine', () => {
  it('prevents direct research -> published and archived -> published transitions', () => {
    assert.ok(!ARTICLE_STATUS_TRANSITIONS.research.includes('published'));
    assert.ok(!ARTICLE_STATUS_TRANSITIONS.draft.includes('published'));
    assert.ok(!ARTICLE_STATUS_TRANSITIONS.review.includes('published'));
    assert.ok(!ARTICLE_STATUS_TRANSITIONS.archived.includes('published'));
  });

  it('permits approved -> published and published -> draft/archived', () => {
    assert.ok(ARTICLE_STATUS_TRANSITIONS.approved.includes('published'));
    assert.ok(ARTICLE_STATUS_TRANSITIONS.published.includes('draft'));
    assert.ok(ARTICLE_STATUS_TRANSITIONS.published.includes('archived'));
  });
});
