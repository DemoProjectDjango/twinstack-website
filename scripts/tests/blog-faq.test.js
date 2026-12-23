import test from 'node:test';
import assert from 'node:assert/strict';
import { loadSite } from '../lib/content.js';

test('published blog FAQ markup contains a question and an answer for every entry', () => {
  const { byUrl } = loadSite();
  for (const page of byUrl.values()) {
    if (!page.article || page.noindex) continue;
    const blocks = page.body.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
    for (const [, raw] of blocks) {
      const data = JSON.parse(raw);
      const nodes = Array.isArray(data) ? data : data['@graph'] || [data];
      for (const node of nodes) {
        if (node['@type'] !== 'FAQPage') continue;
        const questions = [node.mainEntity].flat();
        assert.ok(questions.length, page.url + ' has an empty FAQ');
        for (const question of questions) {
          assert.ok(question?.name?.trim(), page.url + ' has an unnamed question');
          assert.ok(question.acceptedAnswer?.text?.trim(), page.url + ' needs an answer for ' + question.name);
        }
      }
    }
  }
});
