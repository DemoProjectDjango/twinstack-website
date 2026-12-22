import test from 'node:test';
import assert from 'node:assert/strict';
import { makeSite, read, removeSite, run, write } from './helpers.js';

function build(t, env) {
  const dir = makeSite({
    'content/pages/home.md': '---\ntitle: Home\nurl: /\n---\n<h1>Home</h1>\n',
    // Keep navigation for other pages out of this one-page fixture.
    'templates/partials/header.html': '<header></header>',
    'templates/partials/footer.html': '<footer></footer>',
  }, { config: { deploy: { cname: 'example.com' } } });
  t.after(() => removeSite(dir));
  const result = run(dir, 'build.js', [], env);
  assert.equal(result.status, 0, result.out);
  return dir;
}

test('an HTTP Pages address cannot downgrade the configured HTTPS domain', (t) => {
  const env = { SITE_URL: 'http://example.com/' };
  const dir = build(t, env);
  const html = read(dir, 'dist/index.html');
  assert.ok(html.includes('rel="canonical" href="https://example.com/"'));
  assert.ok(html.includes('property="og:url" content="https://example.com/"'));
  assert.ok(html.includes('https://example.com/#organization'));
  const sitemap = read(dir, 'dist/sitemap.xml');
  assert.ok(sitemap.includes('<loc>https://example.com/</loc>'));
  const check = run(dir, 'check.js', [], env);
  assert.equal(check.status, 0, check.out);

  // Check the emitted files independently of the content model.
  write(dir, 'dist/sitemap.xml', sitemap.replace('https://example.com/', 'http://example.com/'));
  write(dir, 'dist/index.html', html.replaceAll('https://example.com/', 'http://example.com/'));
  const broken = run(dir, 'check.js', [], env);
  assert.equal(broken.status, 1);
  assert.match(broken.out, /error +sitemap.xml.*HTTP/);
  assert.match(broken.out, /error +\/.*canonical.*HTTP/);
  assert.match(broken.out, /error +\/.*og:url.*HTTP/);
});

test('local HTTP previews keep their own origin', (t) => {
  const env = { SITE_URL: 'http://localhost:4321' };
  const dir = build(t, env);
  assert.ok(read(dir, 'dist/sitemap.xml').includes('<loc>http://localhost:4321/</loc>'));
  const check = run(dir, 'check.js', [], env);
  assert.equal(check.status, 0, check.out);
});

test('a Pages project keeps its own address and base path', (t) => {
  const dir = build(t, { SITE_URL: 'https://owner.github.io/project/', BASE_PATH: '/project' });
  assert.ok(read(dir, 'dist/index.html').includes('rel="canonical" href="https://owner.github.io/project/"'));
  assert.ok(read(dir, 'dist/sitemap.xml').includes('<loc>https://owner.github.io/project/</loc>'));
});
