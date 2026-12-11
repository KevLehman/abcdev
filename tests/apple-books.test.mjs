import { readFileSync } from 'node:fs';
import { DatabaseSync } from 'node:sqlite';
import { expect, it } from 'vitest';

it('counts highlights by book even when two titles match', () => {
  const article = readFileSync('src/content/articles/the-apple-books-data-model-1f8h.md', 'utf8');
  const query = article.match(/SELECT b\.ZTITLE, count\(\*\) AS highlights[^;]+;/)[0];
  const db = new DatabaseSync(':memory:');
  db.exec(readFileSync('public/apple-books/schema.sql', 'utf8'));
  db.exec(readFileSync('public/apple-books/queries.sql', 'utf8'));
  const rows = db.prepare(query).all();
  db.close();
  expect(rows.map(row => row.highlights)).toEqual([1, 1]);
});
