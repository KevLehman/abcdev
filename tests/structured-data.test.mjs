import { describe, it, expect } from 'vitest';
import { serializeStructuredData } from '../src/lib/structured-data.mjs';

const page = {
  site: new URL('https://kevinaleman.com/'),
  canonicalURL: new URL('https://kevinaleman.com/a-post'),
  description: 'An entry from the logbook.',
  ogImageURL: 'https://kevinaleman.com/og/a-post.png',
};
const article = {
  title: 'A post',
  publishedTime: new Date('2020-05-10T17:12:33.962Z'),
  tags: ['postgresql', 'sql'],
};

describe('serializeStructuredData', () => {
  it('identifies a translated directory with its own URL and dates', () => {
    const canonicalURL = new URL('/es/skills/', page.site);
    const collectionPage = { name: 'Skills para agentes', datePublished: '2026-11-05', dateModified: '2026-11-17' };
    const graph = JSON.parse(serializeStructuredData({ ...page, canonicalURL, lang: 'es', collectionPage }))['@graph'];
    expect(graph).toContainEqual(expect.objectContaining({
      '@type': 'CollectionPage', '@id': canonicalURL.href, inLanguage: 'es', ...collectionPage,
    }));
    expect(graph.some(node => node['@type'] === 'BlogPosting')).toBe(false);
  });

  it('identifies the language of a translated article', () => {
    const doc = JSON.parse(serializeStructuredData({ ...page, article, lang: 'es' }));
    expect(doc['@graph'].find((node) => node['@type'] === 'BlogPosting').inLanguage).toBe('es');
  });
  it('connects the personal site to its owner and existing profiles', () => {
    const doc = JSON.parse(serializeStructuredData(page));
    expect(doc['@context']).toBe('https://schema.org');
    const person = doc['@graph'].find((node) => node['@type'] === 'Person');
    const website = doc['@graph'].find((node) => node['@type'] === 'WebSite');
    expect(person).toMatchObject({
      '@id': 'https://kevinaleman.com/#kevin-aleman',
      name: 'Kevin Aleman',
      url: 'https://kevinaleman.com/',
      jobTitle: 'Backend Engineer',
      sameAs: [
        'https://dev.to/kaleman15',
        'https://github.com/KevLehman',
        'https://twitter.com/kaleman15',
        'https://www.facebook.com/k.alemangarcia',
      ],
    });
    expect(website).toMatchObject({
      url: 'https://kevinaleman.com/',
      publisher: { '@id': person['@id'] },
    });
    expect(doc['@graph'].some((node) => node['@type'] === 'BlogPosting')).toBe(false);
  });

  it('uses real article metadata and links its author and canonical page', () => {
    const modifiedTime = '2026-12-01T04:32:23.000Z';
    const doc = JSON.parse(serializeStructuredData({ ...page, article: { ...article, modifiedTime } }));
    const post = doc['@graph'].find((node) => node['@type'] === 'BlogPosting');
    expect(post).toMatchObject({
      headline: 'A post',
      description: 'An entry from the logbook.',
      url: 'https://kevinaleman.com/a-post',
      datePublished: '2020-05-10T17:12:33.962Z',
      dateModified: modifiedTime,
      author: { '@id': 'https://kevinaleman.com/#kevin-aleman' },
      image: 'https://kevinaleman.com/og/a-post.png',
      keywords: ['postgresql', 'sql'],
      mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://kevinaleman.com/a-post' },
    });
  });

  it('omits the modification date when no revision is known', () => {
    const doc = JSON.parse(serializeStructuredData({ ...page, article }));
    expect(doc['@graph'].find((node) => node['@type'] === 'BlogPosting')).not.toHaveProperty('dateModified');
  });

  it('keeps script terminators inert while preserving the original text as JSON', () => {
    const title = 'Code </script><script>alert("x")</script> & types';
    const description = 'Quotes " and newlines\nwith <html> and \u2028 separators.';
    const serialized = serializeStructuredData({
      ...page, description, article: { ...article, title },
    });
    expect(serialized).not.toContain('<');
    const post = JSON.parse(serialized)['@graph'].find((node) => node['@type'] === 'BlogPosting');
    expect(post.headline).toBe(title);
    expect(post.description).toBe(description);
  });

  it('does not describe noindex pages as public entities or articles', () => {
    expect(serializeStructuredData({ ...page, noindex: true })).toBeNull();
    expect(serializeStructuredData({ ...page, article, noindex: true })).toBeNull();
  });
});
