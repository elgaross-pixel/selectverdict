import manifest from '../../scheduled-content/manifest.json';

export function getScheduledArticle(canonical: string, title: string, description: string) {
  const destination = `src/pages${canonical}index.astro`;
  const entry = manifest.entries.find((item) => item.destination === destination);
  if (!entry || entry.status !== 'published' || !entry.publishedAt) {
    throw new Error(`Missing published manifest entry and date for ${canonical}`);
  }
  const publishedAt = entry.publishedAt;
  return {
    publishedAt,
    schema: {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: title,
      description,
      datePublished: publishedAt,
      author: { '@type': 'Organization', name: 'SelectVerdict' },
      publisher: { '@type': 'Organization', name: 'SelectVerdict' },
    },
  };
}
