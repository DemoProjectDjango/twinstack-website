import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../lib/content.js';
import { makeSite, read, removeSite, run } from './helpers.js';

test('every service includes a project example and links to a published resource', () => {
  const { byUrl } = loadSite();
  const anchors = new Set();
  for (const page of byUrl.values()) {
    if (!page.url.startsWith('/services/') || page.noindex) continue;
    const anchor = page.directoryAnchor || page.slug;
    assert.ok(!anchors.has(anchor), 'Repeated directory anchor ' + anchor);
    anchors.add(anchor);
    assert.ok(page.serviceLabel && page.serviceSummary && Number.isFinite(page.serviceOrder), page.url);
    assert.ok(page.projectQuestion && page.projectExample && page.projectCheck, page.url);
    assert.ok(page.body.includes('{{> consulting-example }}'), page.url);
    const target = byUrl.get(page.projectLink);
    assert.ok(page.projectLinkLabel && target && !target.noindex && target.url !== page.url, page.url);
  }
  assert.ok(anchors.size > 0);
});

test('directory links and Service entities share their order and exclude hidden pages', (t) => {
  const service = (name, order, extra = '') => `---
title: ${name}
url: /services/${name}.html
serviceOrder: ${order}
serviceLabel: ${name}
serviceSummary: A sample project
${extra}
---
<h1>${name}</h1>`;
  const dir = makeSite({
    'templates/partials/header.html': '<header></header>',
    'templates/partials/footer.html': '<footer></footer>',
    'content/pages/home.md': '---\ntitle: Home\nurl: /\n---\n<h1>Home</h1>',
    'content/pages/services.md': '---\ntitle: Services\nurl: /services.html\nconsultingIndex: true\n---\n<h1>Services</h1>\n{{# each page.directory }}<a href="{{ url }}">{{ label }}</a>{{/ each }}',
    'content/pages/a.md': service('A', 2),
    'content/pages/b.md': service('B', 1),
    'content/pages/c.md': service('C', 3, 'noindex: true'),
  });
  t.after(() => removeSite(dir));
  const result = run(dir, 'build.js');
  assert.equal(result.status, 0, result.out);
  const html = read(dir, 'dist/services.html');
  const links = [...html.matchAll(/href="(\/services\/[^"]+)"/g)].map(([, url]) => url);
  assert.deepEqual(links, ['/services/B.html', '/services/A.html']);
  const graph = JSON.parse(html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)[1])['@graph'];
  const directory = graph.find((node) => node['@type'] === 'CollectionPage').mainEntity;
  assert.equal(directory.numberOfItems, links.length);
  const items = directory.itemListElement;
  assert.deepEqual(items.map(({ item }) => item['@id']), links.map((path) => 'https://example.com' + path + '#service'));
  assert.ok(items.every(({ item }) => item.provider['@id'] === 'https://example.com/#organization'));
});
