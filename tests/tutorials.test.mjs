import { readFileSync, mkdtempSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { gunzipSync } from 'node:zlib';
import { expect, it } from 'vitest';

const article = name => readFileSync(`src/content/articles/${name}.md`, 'utf8');

it('uses the current execution statistics and word similarity settings', () => {
  const stats = article('getting-query-stats-in-postgresql').match(/select round\([\s\S]*?limit 10;/i)[0];
  expect(stats).toContain('total_exec_time');
  expect(stats).not.toMatch(/\b(total|mean|stddev)_time\b/);
  expect(article('fuzzy-searching-with-postgresql')).toMatch(/SHOW pg_trgm\.word_similarity_threshold;/i);
});

it('uses a valid PostgreSQL timestamp range type for time zones', () => {
  expect(article('postgresql-manage-schedules')).toContain('`tstzrange`');
});

it('runs the streaming gzip example and refuses to overwrite an existing file', () => {
  const source = [...article('the-beauty-of-node-streams').matchAll(/```js\n([\s\S]*?)```/g)].at(-1)[1];
  const cwd = mkdtempSync(join(tmpdir(), 'logbook-stream-'));
  try {
    writeFileSync(join(cwd, 'compress.mjs'), source);
    writeFileSync(join(cwd, 'input'), 'abc');
    const run = () => spawnSync(process.execPath, ['compress.mjs', 'input'], { cwd });
    expect(run().status).toBe(0);
    expect(gunzipSync(readFileSync(join(cwd, 'input.gz'))).toString()).toBe('abc');
    expect(run().status).not.toBe(0);
  } finally {
    rmSync(cwd, { recursive: true, force: true });
  }
});
