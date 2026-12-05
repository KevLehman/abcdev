import { spawnSync } from 'node:child_process';

export function gitDate(paths, { added = false } = {}) {
  const args = ['log', '-1', '--format=%cI', ...(added ? ['--diff-filter=A'] : []), '--', ...paths];
  return spawnSync('git', args, { encoding: 'utf8' }).stdout?.trim() || undefined;
}
