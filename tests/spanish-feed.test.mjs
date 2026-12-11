import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';
import { beforeAll, expect, it } from 'vitest';

beforeAll(() => {
  execFileSync('npm', ['run', 'build'], { stdio: 'pipe' });
}, 30000);

it.each([
  ['feed.xml', '/the-apple-books-data-model-1f8h/'],
  ['es/feed.xml', '/from-js-to-go-ii/?lang=es'],
])('resurfaces revisions in %s without changing article URLs', (file, path) => {
  const feed = readFileSync('dist/' + file, 'utf8');
  const items = feed.match(/<item>.*?<\/item>/gs);
  const url = 'https://kevinaleman.com' + path;
  const matches = items.filter(item => item.includes('<link>' + url + '</link>'));
  expect(matches).toHaveLength(1);
  expect(matches[0]).toContain('<guid isPermaLink="false">');
  const dates = items.map(item => Date.parse(item.match(/<pubDate>(.*?)<\/pubDate>/)[1]));
  expect(dates).toEqual([...dates].sort((a, b) => b - a));
  expect(feed).toContain('<guid isPermaLink="true">');
});

it('publishes Spanish articles with their public language URLs', () => {
  const feed = readFileSync('dist/es/feed.xml', 'utf8');
  expect(feed).toContain('La IA puede escribir tu código. Tú construyes tu reputación.');
  expect(feed).toContain('<link>https://kevinaleman.com/in-the-ai-era-code-is-cheap-reputation-isnt-3482/?lang=es</link>');
  expect(feed).not.toContain('In the AI Era, Code Is Cheap');
});

it('advertises the feed for the page language', () => {
  const spanish = readFileSync('dist/es/index.html', 'utf8');
  const english = readFileSync('dist/index.html', 'utf8');
  expect(spanish).toMatch(/type="application\/rss\+xml"[^>]*href="https:\/\/kevinaleman\.com\/es\/feed\.xml"/);
  expect(english).toMatch(/type="application\/rss\+xml"[^>]*href="https:\/\/kevinaleman\.com\/feed\.xml"/);
  expect(spanish).toMatch(/href="\/es\/feed\.xml"[^>]*>Suscribirse por RSS<\/a>/);
  expect(english).toMatch(/href="\/feed\.xml"[^>]*>Subscribe via RSS<\/a>/);
});

it('links to the original articles in the reader’s language', () => {
  const english = readFileSync('dist/from-js-to-go-ii/index.html', 'utf8');
  const spanish = readFileSync('dist/translations/from-js-to-go-ii/index.html', 'utf8');
  const streak = readFileSync('dist/i-used-ai-to-cheat-my-way-to-a-156-day-reading-streak/index.html', 'utf8');
  expect(english).toContain('href="/from-js-to-go-i/"');
  expect(spanish).toContain('href="/from-js-to-go-i/?lang=es"');
  expect(streak).toContain('href="https://kevinaleman.com/the-apple-books-data-model-1f8h/"');
  expect(streak).toContain('href="https://kevinaleman.com/the-future-after-ai-2767/"');
});
