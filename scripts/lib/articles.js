// Older posts live in pages alongside the two entry routes used by the blog.
// Read existing JSON-LD so an imported byline is never replaced or duplicated.
export function articleInfo({ collection, url, body, date, updated }) {
  if (collection !== 'blog' && !/^\/(?:blog|products\/[^/]+\/blogs)\/[^/]+\.html$/.test(url)) return null;
  const blocks = body.matchAll(/<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi);
  for (const [, content] of blocks) {
    let data;
    try {
      data = JSON.parse(content);
    } catch {
      throw new Error(`Invalid article JSON-LD in ${url}`);
    }
    const nodes = Array.isArray(data) ? data : data['@graph'] || [data];
    const article = nodes.find((node) => ['BlogPosting', 'Article', 'TechArticle', 'NewsArticle'].includes(node['@type']));
    if (article) return {
      embedded: true,
      date: date || article.datePublished,
      updated: updated || article.dateModified,
      headline: article.headline,
    };
  }
  return { embedded: false, date, updated };
}

export function feedPosts(entries) {
  return entries.filter((entry) => entry.article && !entry.translationOf && Number.isFinite(Date.parse(entry.article.date)))
    .sort((a, b) => Date.parse(b.article.date) - Date.parse(a.article.date) || a.url.localeCompare(b.url))
    .slice(0, 25);
}
