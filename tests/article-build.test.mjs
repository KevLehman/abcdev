import { execFileSync } from 'node:child_process';
import { readFileSync, readdirSync } from 'node:fs';
import { beforeAll, expect, it } from 'vitest';

beforeAll(() => {
  execFileSync('npm', ['run', 'build'], { stdio: 'pipe' });
}, 60000);

it('keeps código abierto as one tag in the Spanish logbook', () => {
  const html = readFileSync('dist/es/index.html', 'utf8');
  const rows = [...html.matchAll(/<a class="row" [^>]*data-tags="([^"]+)"/g)];
  const tags = rows.find(([, value]) => value.includes('código abierto'))[1];
  const values = tags.replaceAll('&quot;', '"');
  expect(values).toContain('"código abierto"');
  expect(JSON.parse(values)).toContain('código abierto');
});

it.each([
  ['from-js-to-go-i', /eng\.uber\.com\/go-geofence/g],
  ['translations/from-js-to-go-i', /eng\.uber\.com\/go-geofence/g],
  ['the-beauty-of-node-streams', /2MountainStream_MCarp\.jpg/g],
  ['you-re-doing-great-and-you-need-to-hear-that-12ba', /thesuccessfactory\.co\.uk|trainingjournal\.com|thumbs\.gfycat\.com/g],
])('excludes broken references from %s', (path, broken) => {
  expect(readFileSync(`dist/${path}/index.html`, 'utf8').match(broken)).toBeNull();
});

it.each([['', 'en'], ['es/', 'es']])('uses the right RSS feed and tracks marketplace clicks in %s', (prefix, lang) => {
  const html = readFileSync(`dist/${prefix}skills/index.html`, 'utf8');
  expect(html).toContain('codex plugin marketplace add KevLehman/agent-skills');
  expect(html).toContain('codex plugin add review-data-screens@kevinaleman');
  expect(html).toContain('href="https://github.com/KevLehman/ts7-lsp"');
  expect(html).toContain(lang === 'es' ? 'Claude Code y Codex CLI' : 'Claude Code and Codex CLI');
  expect(html).toContain(lang === 'es' ? 'Ver definiciones' : 'Find definitions');
  const feeds = html.match(/<a [^>]*href="[^"]*feed\.xml"[^>]*>/g);
  expect(feeds).toHaveLength(2);
  for (const link of feeds) {
    expect(link).toContain(`href="/${prefix}feed.xml"`);
    expect(link).toContain(`data-goatcounter-click="rss/${lang}"`);
  }
  expect(html.match(/data-goatcounter-click="github\/skills\/[^"]+"/g)).toHaveLength(
    html.match(/class="skill"/g).length + 1
  );
});

it('preloads the responsive cover and defers the Rocket.Chat diagrams', () => {
  const page = readFileSync('dist/how-abac-works-in-rocketchat/index.html', 'utf8');
  const diagrams = page.match(/<img [^>]*src="\/(?:images|_astro)\/abac-(?:attribute|cached|membership)[^>]+>/g);
  expect(diagrams).toHaveLength(3);
  for (const img of diagrams) {
    expect(img).toContain('loading="lazy"');
    expect(img).toMatch(/ width="[1-9]\d*"/);
    expect(img).toMatch(/ height="[1-9]\d*"/);
  }
  const source = page.match(/<source [^>]*type="image\/avif"[^>]*>/)?.[0];
  const preload = page.match(/<link [^>]*as="image"[^>]*>/g);
  expect(preload).toHaveLength(1);
  for (const key of ['srcset', 'sizes']) {
    expect(preload[0]).toContain('image' + source.match(new RegExp(key + '="[^"]+"'))[0]);
  }
});

it.each([['', 'menu'], ['es/', 'menú']])('offers a collapsed mobile menu on /%s', (path, label) => {
  const header = readFileSync(`dist/${path}index.html`, 'utf8').match(/<header\b.*?<\/header>/s)[0];
  expect(header).toMatch(/<button [^>]*aria-controls="site-nav"[^>]*aria-expanded="false"/);
  expect(header).toContain('>' + label + '</span>');
  expect(header).toMatch(/<nav id="site-nav".*id="search-open".*data-language-switch.*id="theme-toggle"/s);
});

it('links both talk indexes to local slide decks and keeps talks out of RSS', () => {
  const { talks } = JSON.parse(readFileSync('src/content/talks/talks.json', 'utf8'));
  const indexes = ['talks/', 'es/talks/'].map(path => readFileSync(`dist/${path}index.html`, 'utf8'));
  const feeds = ['feed.xml', 'es/feed.xml'].map(path => readFileSync(`dist/${path}`, 'utf8'));
  const sitemap = readFileSync('dist/sitemap-0.xml', 'utf8');
  for (const { slug, slides, lang, summary } of talks) {
    const assets = `/talks/${slug}`;
    const path = (lang === 'es' ? '/es' : '') + assets + '/';
    for (const index of indexes) expect(index.includes(`href="${path}"`), path).toBe(true);
    for (const feed of feeds) expect(feed).not.toContain(path);
    const page = readFileSync(`dist${path}index.html`, 'utf8');
    expect(page).toContain(`<link rel="canonical" href="https://kevinaleman.com${path}"`);
    expect(sitemap).toContain(`<loc>https://kevinaleman.com${path}</loc>`);
    expect(page.includes(`href="${assets}.pdf" download`), slug).toBe(true);
    for (const action of ['open', 'download']) {
      expect(page.includes(`data-goatcounter-click="slides/${action}/${slug}"`), slug).toBe(true);
    }
    expect(page).toContain(summary);
    const reading = page.match(/<p\b[^>]*>[^<]*<a href="(\/[^"]+)"/)?.[1];
    expect(reading, slug).toBeDefined();
    const { pathname, hash } = new URL(reading, 'https://kevinaleman.com');
    const article = readFileSync(`dist${pathname}index.html`, 'utf8');
    expect(article.includes('data-language-article='), slug).toBe(true);
    if (hash) expect(article.includes(`id="${hash.slice(1)}"`), slug).toBe(true);
    expect(readFileSync(`dist${assets}.pdf`).subarray(0, 5).toString()).toBe('%PDF-');
    const files = readdirSync(`dist${assets}`);
    for (const i of slides.keys()) {
      expect(files).toContain(`${i + 1}.webp`);
      expect(page).toContain(`src="${assets}/${i + 1}.webp"`);
    }
  }
});

it('offers a responsive WebP version of the Chrome extension screenshot', () => {
  const page = readFileSync('dist/how-to-make-a-chrome-extension/index.html', 'utf8');
  const screenshot = page.match(/<img [^>]*src="[^"]*how-to-make-a-js-ext-1[.][^>]*>/)?.[0];
  expect(screenshot).toMatch(/srcset="[^"]*\.webp 400w/);
  expect(screenshot).toContain('sizes="');
});

it('pairs the API security translations and links both to the Rocket.Chat example and back', () => {
  const en = '/talks/api-security-fundamentals/';
  const es = '/es/talks/api-security-fundamentals-es/';
  const rocket = '/how-abac-works-in-rocketchat/';
  const article = readFileSync(`dist${rocket}index.html`, 'utf8');
  for (const path of [en, es]) {
    const page = readFileSync(`dist${path}index.html`, 'utf8');
    expect(page.includes(`href="${rocket}#`)).toBe(true);
    expect(article.includes(`href="${path}"`)).toBe(true);
    expect(page.includes(`hreflang="es" href="https://kevinaleman.com${es}"`)).toBe(true);
    expect(page.includes(`hreflang="en" href="https://kevinaleman.com${en}"`)).toBe(true);
  }
});

it('includes the local webhook example in place of the missing Dialogflow video', () => {
  const demo = readFileSync('dist/talks/dialogflow-go/index.html', 'utf8');
  expect(demo.includes('localhost:8080')).toBe(true);
});

it('reserves space for article covers and serves DEV images locally', () => {
  const pages = readdirSync('dist', { recursive: true }).filter(path => path.endsWith('index.html'));
  const articles = pages.map(path => readFileSync('dist/' + path, 'utf8')).filter(html => html.includes('data-language-article='));
  const covers = articles.flatMap(html => html.match(/<img [^>]*class="hero-img"[^>]*>/g) ?? []);
  expect(covers.length).toBeGreaterThan(0);
  expect(covers.filter(img => !/width="[1-9]\d*"/.test(img) || !/height="[1-9]\d*"/.test(img))).toHaveLength(0);
  expect(articles.filter(html => /<img [^>]*src="https:\/\/(media2\.dev\.to|dev-to-uploads\.)/.test(html))).toHaveLength(0);
});

it('sends each Markdown export to its own HTML canonical, including translations', () => {
  const headers = readFileSync('dist/_headers', 'utf8');
  for (const file of readdirSync('dist/markdown', { recursive: true }).filter(path => path.endsWith('.md'))) {
    const original = readFileSync('dist/markdown/' + file, 'utf8').match(/^Original: (.+)$/m)[1];
    expect(headers).toContain(`/markdown/${file}\n  Link: <${original}>; rel="canonical"`);
  }
});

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
