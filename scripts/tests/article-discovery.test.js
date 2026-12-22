import test from 'node:test';
import assert from 'node:assert/strict';
import { makeSite, read, removeSite, run } from './helpers.js';
import { articleInfo, feedPosts } from '../lib/articles.js';

test('the two article paths share one feed without duplicating imported authors', (t) => {
  const dir = makeSite({
    'templates/partials/header.html': '<header></header>',
    'templates/partials/footer.html': '<footer></footer>',
    'content/pages/home.md': '---\ntitle: Home\nurl: /\n---\n<h1>Home</h1>',
    'content/pages/guide.md': '---\ntitle: Guide\nurl: /blog/guide.html\ndate: 2025-11-02\nauthor: TwinStack Team\nogImage: /cover.png\n---\n<h1>Guide</h1>',
    'content/pages/import.md': `---
title: Import
url: /products/tool/blogs/import.html
---
<h1>Import</h1>
<script type="application/ld+json">{"@graph":[{"@type":"BlogPosting","headline":"Import & review","author":{"@type":"Person","name":"Ada"},"datePublished":"2025-11-04"}]}</script>`,
    'content/pages/hidden.md': '---\ntitle: Hidden\nurl: /blog/hidden.html\ndate: 2025-12-01\nnoindex: true\n---\n<h1>Hidden</h1>',
  });
  t.after(() => removeSite(dir));
  const result = run(dir, 'build.js');
  assert.equal(result.status, 0, result.out);
  const feed = read(dir, 'dist/rss.xml');
  assert.equal(feed.match(/<item>/g)?.length, 2);
  assert.match(feed, /Import &amp; review[\s\S]*<title>Guide<\/title>/);
  const guide = read(dir, 'dist/blog/guide.html');
  assert.match(guide, /"@type":"BlogPosting"/);
  assert.match(guide, /"image":"https:\/\/example.com\/cover.png"/);
  assert.match(guide, /"name":"TwinStack Team"/);
  const imported = read(dir, 'dist/products/tool/blogs/import.html');
  assert.equal(imported.match(/"BlogPosting"/g)?.length, 1);
  assert.match(imported, /"name":"Ada"/);
  assert.match(imported, /property="og:type" content="article"/);
  assert.doesNotMatch(read(dir, 'dist/index.html'), /"BlogPosting"/);
  assert.doesNotMatch(read(dir, 'dist/sitemap.xml'), /<loc>https:\/\/example.com\/<\/loc>\s*<lastmod>/);
});

test('feed caps at 25 dated posts and excludes indexes, case studies and translations', () => {
  for (const url of ['/blog.html', '/case-studies/test.html', '/products/tool/']) {
    assert.equal(articleInfo({ collection: 'pages', url, body: '' }), null);
  }
  const entries = Array.from({ length: 28 }, (_, i) => ({
    url: '/blog/' + i + '.html', article: { date: '2025-02-' + String(i + 1).padStart(2, '0') },
  }));
  const posts = feedPosts([...entries, { article: {} }, { article: { date: '2025-03-01' }, translationOf: '/blog/4.html' }]);
  assert.equal(posts.length, 25);
  assert.equal(posts[0].url, '/blog/27.html');
  assert.equal(posts.at(-1).url, '/blog/3.html');
});
