import { getCollection } from 'astro:content';
import { articlePath } from './article-language.mjs';

export async function feedItems(lang, site) {
  const articles = await getCollection('articles', ({ data }) =>
    !data.draft && !data.unlisted && data.lang === lang);
  return articles.map((article) => {
    const { title, date, rssUpdated, excerpt } = article.data;
    const link = new URL(articlePath(article), site);
    if (lang === 'es') link.search = 'lang=es';
    return {
      title: rssUpdated ? `${lang === 'es' ? 'Actualizado' : 'Updated'} — ${title}` : title,
      pubDate: rssUpdated ?? date,
      description: excerpt,
      link: link.href,
      // Only an explicit revision should give an existing post a new feed identity.
      customData: rssUpdated
        ? `<guid isPermaLink="false">${link.href}#updated-${rssUpdated.toISOString()}</guid>`
        : undefined,
    };
  }).sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime());
}
