import test from 'node:test';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import { loadSite } from '../lib/content.js';

test('each catalogue example leads to the matching app and AppExchange listing', () => {
  const { data, byUrl } = loadSite();
  const listings = new Set();
  for (const app of data.company.showcase.apps) {
    const product = byUrl.get(app.url);
    const example = byUrl.get(app.example);
    assert.ok(product && example, 'Missing product or example for ' + app.name);
    assert.ok(!example.noindex && !example.draft, 'Hidden example for ' + app.name);
    assert.ok(example.body.includes('href="' + app.url + '"'), app.example + ' should link to ' + app.url);
    const listing = new URL(app.listing);
    assert.equal(listing.origin, 'https://appexchange.salesforce.com');
    const id = listing.searchParams.get('listingId');
    assert.ok(id && !listings.has(id), 'Missing or repeated listing for ' + app.name);
    listings.add(id);
    assert.ok(product.body.includes(app.listing), 'Check the AppExchange link for ' + app.name);
  }
});

test('app guides connect downloads, examples and consulting services', () => {
  const { data, byUrl } = loadSite();
  const files = new Set();
  for (const app of data.company.showcase.apps) {
    const guide = byUrl.get(app.example);
    const service = byUrl.get(guide.parentUrl);
    const story = byUrl.get(service.projectCase);
    assert.match(guide.body, /id="practice"/);
    assert.ok(guide.body.includes('href="' + service.projectCase + '"'));
    assert.match(story.body, /illustrative (example|scenario)/i);
    assert.ok(story.body.includes('href="' + app.url + '"'));
    assert.ok(story.body.includes('href="' + guide.parentUrl));
    for (const page of [story, byUrl.get(app.url)]) {
      assert.ok(page.body.includes('href="' + app.example + '#practice"'), page.url);
    }
    const downloads = [...guide.body.matchAll(/href="(\/assets\/files\/[^"]+)" download/g)];
    assert.equal(downloads.filter(m => m[1].endsWith('.pdf')).length, 1);
    for (const [, path] of downloads) {
      assert.ok(!files.has(path), path);
      files.add(path);
      const signature = readFileSync('.' + path).subarray(0, 4).toString('hex');
      assert.equal(signature, path.endsWith('.pdf') ? '25504446' : '504b0304');
    }
  }
  assert.equal(files.size, 5);
  assert.ok(files.has('/assets/files/TwinStack-Harbor-Club-Practice-Kit.zip'));
});

test('Smart Forms promises create-only public submissions and links installers directly', () => {
  const { data, byUrl } = loadSite();
  const app = data.company.showcase.apps[0];
  const product = byUrl.get(app.url);
  assert.doesNotMatch([product.body, product.description, product.metaDescription, app.summary].join(' '),
    /creates? or updates?|created or updated/i);
  assert.match(product.body, /Public forms cannot read or change existing records/);
  const story = byUrl.get('/case-studies/evergreen-valley-youth-alliance.html');
  assert.match(story.body, /href="{{ data.company.showcase.apps.0.listing }}"[^>]*>\s*Get Smart Forms/);
});
