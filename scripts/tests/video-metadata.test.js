import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../lib/content.js';

// Imported pages carry the video markup alongside their YouTube player.
test('video metadata identifies the embedded demo and includes its publication date', () => {
  const { all } = loadSite();
  let count = 0;
  for (const page of all) {
    const blocks = page.body.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
    for (const [, raw] of blocks) {
      const data = JSON.parse(raw);
      for (const video of data['@graph'] || [data]) {
        if (video['@type'] !== 'VideoObject') continue;
        count++;
        for (const field of ['name', 'thumbnailUrl', 'uploadDate']) {
          assert.ok(video[field]?.length, page.url + ' missing ' + field);
        }
        assert.ok(Number.isFinite(Date.parse(video.uploadDate)), page.url + ' invalid uploadDate');
        if (video.embedUrl?.startsWith('https://www.youtube.com/embed/')) {
          const id = new URL(video.embedUrl).pathname.split('/').pop();
          const body = page.body.replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
          assert.ok(id && body.includes(id), page.url + ' video does not match the demo');
          assert.ok([video.thumbnailUrl].flat().some(url => url.includes('/' + id + '/')), page.url);
        }
      }
    }
  }
  assert.ok(count > 0, 'expected demo videos in the published site');
});
