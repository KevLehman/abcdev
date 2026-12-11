import { getCollection } from 'astro:content';
import { articleURL } from '../lib/article-language.mjs';

export async function GET({ site }) {
  const articles = await getCollection('articles', ({ data }) => !data.draft && !data.unlisted);
  const rules = articles.map(article =>
    `/markdown/${article.id}.md\n  Link: <${articleURL(article, site)}>; rel="canonical"\n`);
  return new Response(rules.join(''), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
