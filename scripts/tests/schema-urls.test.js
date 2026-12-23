import test from 'node:test';
import assert from 'node:assert/strict';
import { alignEmbeddedSchema, schemaUrlAliases } from '../lib/schema.js';

const root = 'https://example.com';
const aliases = schemaUrlAliases(['/', '/services.html', '/blog/guide.html', '/apps/', '/apps.html']
  .map((path) => ({ absoluteUrl: root + path })));

test('imported JSON-LD follows the published URL in breadcrumbs, pages and entity IDs', () => {
  const data = {
    '@graph': [
      { '@id': root + '/services#service', url: root + '/services' },
      { item: root + '/blog/guide', mainEntityOfPage: { '@id': root + '/blog/guide' } },
    ],
  };
  const open = '<script type="application/ld+json" id="ts-schema">';
  const result = alignEmbeddedSchema(open + JSON.stringify(data) + '</script>', aliases);
  const [service, link] = JSON.parse(result.slice(open.length, -9))['@graph'];
  assert.equal(service['@id'], root + '/services.html#service');
  assert.equal(service.url, root + '/services.html');
  assert.equal(link.item, root + '/blog/guide.html');
  assert.equal(link.mainEntityOfPage['@id'], link.item);
  assert.equal(alignEmbeddedSchema(result, aliases), result);
});

test('aliases do not rewrite prose, other scripts, external URLs or ambiguous paths', () => {
  const raw = JSON.stringify({
    name: root + '/services', url: 'https://other.example/services', item: root + '/apps',
    publisher: { '@id': root + '/#organization' }, image: { url: root + '/services?image=1' },
  });
  const html = '<script type="application/ld+json">' + raw + '</script>' +
    '<script>const example = {"url":"https://example.com/services"}</script>';
  assert.equal(alignEmbeddedSchema(html, aliases), html);
  const collision = schemaUrlAliases([{ absoluteUrl: root + '/news' }, { absoluteUrl: root + '/news.html' }]);
  assert.equal(collision.size, 0);
});
