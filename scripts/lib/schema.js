/** Builds the JSON-LD block for a page. Search engines get structured data for free. */

export function buildJsonLd({ site, page, faqItems = [] }) {
  const org = {
    '@type': 'Organization',
    '@id': `${site.url}/#organization`,
    name: site.name,
    url: site.url,
    ...(site.contact?.email && { email: site.contact.email }),
    ...(site.contact?.phone && { telephone: site.contact.phone }),
    ...(site.contact?.address && { address: site.contact.address }),
    ...(site.foundedYear && { foundingDate: String(site.foundedYear) }),
    ...(site.description && { description: site.description }),
    sameAs: Object.values(site.social || {}).filter(Boolean),
    // The full logo when the site has one uploaded, else the mark.
    logo: `${site.url}${site.brand?.logo || site.brand?.logoMark || ''}`,
  };

  const graph = [org, {
    '@type': 'WebPage',
    '@id': `${page.absoluteUrl}#webpage`,
    url: page.absoluteUrl,
    name: page.seo?.title || page.title,
    description: page.seo?.description || page.description,
    isPartOf: { '@id': `${site.url}/#organization` },
  }];

  if (page.consultingIndex && page.directory?.length) {
    const collection = graph[1];
    collection['@type'] = 'CollectionPage';
    collection.isPartOf = { '@id': site.url + '/#website' };
    collection.publisher = { '@id': org['@id'] };
    collection.mainEntity = {
      '@type': 'ItemList',
      numberOfItems: page.directory.length,
      itemListElement: page.directory.map(({ label, summary, url }, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'Service',
          '@id': site.url + url + '#service',
          name: label,
          description: summary,
          url: site.url + url,
          provider: { '@id': org['@id'] },
        },
      })),
    };
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url + '/' },
        { '@type': 'ListItem', position: 2, name: 'Services', item: page.absoluteUrl },
      ],
    });
  }

  if (page.article && !page.article.embedded) {
    graph.push({
      '@type': 'BlogPosting',
      '@id': `${page.absoluteUrl}#article`,
      url: page.absoluteUrl,
      headline: page.title,
      ...(page.seo?.imageOwn && { image: page.seo.image }),
      description: page.description,
      datePublished: page.date,
      dateModified: page.updated || page.date,
      author: { '@type': 'Organization', name: page.author || site.name, url: site.url },
      publisher: { '@id': `${site.url}/#organization` },
      mainEntityOfPage: page.absoluteUrl,
      keywords: (page.tags || []).join(', '),
    });
  }

  if (page.collection === 'products') {
    graph.push({
      '@type': 'SoftwareApplication',
      name: page.title,
      description: page.description,
      applicationCategory: 'BusinessApplication',
      url: page.absoluteUrl,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      publisher: { '@id': `${site.url}/#organization` },
    });
  }

  if (page.collection === 'services') {
    graph.push({
      '@type': 'Service',
      name: page.title,
      description: page.description,
      ...(page.serviceType && { serviceType: page.serviceType }),
      provider: { '@id': `${site.url}/#organization` },
      areaServed: page.areaServed || 'Worldwide',
    });
  }

  if (faqItems.length) {
    graph.push({
      '@type': 'FAQPage',
      mainEntity: faqItems.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    });
  }

  if (page.parentLabel) {
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: site.url },
        { '@type': 'ListItem', position: 2, name: page.parentLabel, item: `${site.url}${page.parentUrl}` },
        { '@type': 'ListItem', position: 3, name: page.title, item: page.absoluteUrl },
      ],
    });
  }

  // Printed raw inside <script type="application/ld+json">: escape what could end the
  // tag or start a comment. \u003c etc. are still valid JSON with the same meaning.
  return scriptJson({ '@context': 'https://schema.org', '@graph': graph });
}

function scriptJson(data) {
  return JSON.stringify(data)
    .replace(/</g, '\\u003c')
    .replace(/>/g, '\\u003e')
    .replace(/&/g, '\\u0026')
    .replace(/\u2028/g, '\\u2028')
    .replace(/\u2029/g, '\\u2029');
}

// Imported articles and service pages can still use an old, extensionless URL
// in their own JSON-LD. Only resolve aliases that identify one published page.
export function schemaUrlAliases(entries) {
  const urls = new Set(entries.map((entry) => entry.absoluteUrl));
  const aliases = new Map();
  for (const url of urls) {
    const alias = url.replace(/\.html$/, '');
    if (alias !== url && !urls.has(alias) && !urls.has(alias + '/')) aliases.set(alias, url);
  }
  return aliases;
}

export function alignEmbeddedSchema(html, aliases) {
  if (!aliases.size) return html;
  const block = /(<script\b[^>]*\btype=["']application\/ld\+json["'][^>]*>)([\s\S]*?)(<\/script>)/gi;
  return html.replace(block, (original, open, raw, close) => {
    let changed = false;
    const data = JSON.parse(raw, (key, value) => {
      if (typeof value !== 'string' || !['@id', 'url', 'item', 'mainEntityOfPage'].includes(key)) return value;
      const base = value.split('#', 1)[0];
      const target = aliases.get(base);
      if (!target) return value;
      changed = true;
      return target + value.slice(base.length);
    });
    return changed ? open + scriptJson(data) + close : original;
  });
}
