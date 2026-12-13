import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { createMarkdownProcessor } from '@astrojs/markdown-remark';
import remarkFigures from '../src/lib/remark-figures.mjs';

describe('article figures', () => {
  it('renders marked Markdown as labeled figures and preserves their content', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render('> [!TIMELINE] Release\n>\n> - Mar: **Build**\n> - Apr: Ship\n\n> [!NOTE] Caution\n>\n> Read [the docs](/docs).');
    expect(code).toContain('class="article-figure article-figure--timeline"');
    expect(code).toContain('Release</p>');
    expect(code).toContain('<strong>Build</strong>');
    expect(code).toContain('class="article-figure article-figure--note"');
    expect(code).toContain('<a href="/docs">the docs</a>');
  });

  it('leaves ordinary quotes and unknown markers alone', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render('> A quote.\n\n> [!OTHER] Keep this.');
    expect(code).toContain('<blockquote>');
    expect(code).toContain('[!OTHER] Keep this.');
    expect(code).not.toContain('article-figure');
  });

  it('renders additional content and diagram types', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const markdown = ['QUOTE', 'TERMINAL', 'FLOW', 'TREE', 'BOARD', 'STAT', 'SPEC', 'CHECK', 'DIFF', 'COMPARE', 'DECISION', 'CHAT', 'ENV', 'ENDPOINT', 'KEYS', 'FAQ', 'CHANGELOG'].map((type) => `> [!${type}] Example\n>\n> Sample content`).join('\n\n');
    const { code } = await processor.render(markdown);
    for (const type of ['quote', 'terminal', 'flow', 'tree', 'board', 'stat', 'spec', 'check', 'diff', 'compare', 'decision', 'chat', 'env', 'endpoint', 'keys', 'faq', 'changelog']) {
      expect(code).toContain(`article-figure--${type}`);
    }
  });

  it('draws bars from rank and meter values while retaining readable values', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render('> [!RANK] Downloads\n>\n> - App: 10\n> - Docs: 5\n\n> [!METER] Progress\n>\n> 75% complete');
    expect(code).toContain('article-figure--rank');
    expect(code).toContain('████████████████████');
    expect(code).toContain('██████████░░░░░░░░░░');
    expect(code).toContain('App: 10');
    expect(code).toContain('███████████████░░░░░');
    expect(code).toContain('75% complete');
    expect(code).toContain('aria-hidden="true"');
  });

  it('leaves invalid or negative chart values as text', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render('> [!RANK]\n>\n> - loss: -4\n\n> [!METER]\n>\n> 150%');
    expect(code).toContain('loss: -4');
    expect(code).toContain('150%');
    expect(code).not.toContain('article-figure__bar');
  });

  it('draws sparklines and hundred-cell charts from supplied numbers', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render('> [!SPARK] Load\n>\n> 1 2 3\n\n> [!WAFFLE] Coverage\n>\n> 50% covered');
    expect(code).toContain('▁▄█');
    expect(code).toContain('1 2 3');
    expect(code).toContain('50% covered');
    expect((code.match(/█/g) ?? []).length).toBe(51);
    expect((code.match(/░/g) ?? []).length).toBe(50);
  });

  it('handles zero, constant and malformed values without misleading graphics', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render('> [!RANK]\n>\n> - A: 0\n> - B: 0\n\n> [!SPARK]\n>\n> 4 4 4\n\n> [!WAFFLE]\n>\n> 101%\n\n> [!RANK]\n>\n> - A: 2\n> - B: -1');
    expect(code).toContain('░░░░░░░░░░░░░░░░░░░░');
    expect(code).toContain('▁▁▁');
    expect((code.match(/class="article-figure__bar"/g) ?? []).length).toBe(3);
  });
});

describe('D2 diagrams', () => {
  it('renders D2 in a flow and on its own, leaving other code alone', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures], syntaxHighlight: false });
    const { code } = await processor.render([
      '> [!FLOW] Connections', '>', '> ```d2 Client talks to "Server" & waits',
      '> client -> server: request', '> ```', '',
      '```d2', 'one -> two', '```', '',
      '```text', 'plain code', '```',
    ].join('\n'));
    expect(code).toContain('article-figure--flow');
    const images = [...code.matchAll(/src="data:image\/svg\+xml;base64,([^"]+)"/g)];
    expect(images).toHaveLength(2);
    const svg = Buffer.from(images[0][1], 'base64').toString();
    expect(svg).toContain('<svg');
    expect(svg).toContain('>request</text>');
    expect(code).toContain('alt="Client talks to &#x22;Server&#x22; &#x26; waits"');
    expect(code).toContain('alt="one -');
    expect(code.match(/class="d2-diagram"/g)).toHaveLength(2);
    expect(code).toContain('<code class="language-text">plain code');
    expect(code).not.toContain('<svg');
  });

  it('identifies the fence when D2 rejects a diagram', async () => {
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures] });
    await expect(processor.render('Intro\n\n```d2\nserver: {\n```')).rejects.toThrow(/D2.*line 3/);
  });

  it('keeps the plugin diagram labels and background together when the OS and site themes differ', async () => {
    const article = readFileSync('src/content/articles/typescript-7-in-claude-code.md', 'utf8');
    const flow = article.match(/> \[!FLOW\][\s\S]*?\n> ```\n/)[0];
    const processor = await createMarkdownProcessor({ remarkPlugins: [remarkFigures] });
    const { code } = await processor.render(flow);
    const svg = Buffer.from(code.match(/base64,([^"]+)/)[1], 'base64').toString();
    expect(svg.match(/<rect [^>]+>/)[0]).not.toContain('fill="transparent"');
    expect(svg).toContain('prefers-color-scheme');
  });
});
