import test from 'node:test';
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
