/**
 * Prefer the author's pick, then shared topics and recency.
 * @template {{ id: string, data: { tags: string[], date: Date, related?: string, draft?: boolean, unlisted?: boolean } }} T
 * @param {T} current
 * @param {T[]} articles
 * @returns {T | null}
 */
export function pickRelatedArticle(current, articles) {
  const eligible = articles.filter((a) => a.id !== current.id && !a.data.draft && !a.data.unlisted);
  const pick = eligible.find((a) => a.id === current.data.related);
  if (pick) return pick;
  const tags = new Set(current.data.tags);
  return eligible
    .map((article) => ({
      article,
      shared: [...new Set(article.data.tags)].filter((tag) => tags.has(tag)).length,
    }))
    .sort((a, b) => b.shared - a.shared
      || b.article.data.date.getTime() - a.article.data.date.getTime()
      || a.article.id.localeCompare(b.article.id))[0]?.article ?? null;
}
