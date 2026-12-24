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

test('each watch page has a visible player, matching metadata and a link from its parent', () => {
  const { all, byUrl } = loadSite();
  const videos = all.filter(page => page.url.startsWith('/videos/'));
  assert.ok(videos.length >= 2);
  for (const page of videos) {
    const player = page.body.match(/<iframe\b[^>]*src="([^"]+)"/);
    const video = JSON.parse(page.body.match(/<script type="application\/ld\+json">(.*?)<\/script>/)[1]);
    assert.equal(video['@type'], 'VideoObject');
    assert.equal(video.embedUrl, player[1]);
    assert.equal(video.url, 'https://twinstack.net' + page.url);
    assert.ok(video.thumbnailUrl.some(url => url.includes('/' + player[1].split('/').pop() + '/')));
    assert.ok(byUrl.get(page.parentUrl).body.includes('href="' + page.url + '"'));
  }
});
