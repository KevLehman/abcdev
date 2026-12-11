import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import readingTime from './src/lib/reading-time.mjs';
import remarkEmbed from './src/lib/remark-embed.mjs';
import remarkFigures from './src/lib/remark-figures.mjs';
import { copyFile, readFile } from 'node:fs/promises';
import { relative } from 'node:path';

let buildDirectory;

// Resolve public URLs as imports so Astro can measure and optimize them without changing the Markdown.
function articleImages() {
  return function visit(node, file) {
    node.children?.forEach(child => visit(child, file));
    if (node.type !== 'image' && node.type !== 'imageReference') return;

    node.data ??= {};
    const props = node.data.hProperties ??= {};
    props.loading ??= 'lazy';
    const path = node.url?.replace(/^https:\/\/kevinaleman\.com\//, '/');
    if (!/^\/(images|apple-books)\//.test(path)) return;

    node.url = relative(file.dirname, 'public' + path);
    if (path.endsWith('.svg')) return;
    props.widths = [400, 800, 1240];
    props.sizes = '(max-width: 640px) calc(100vw - 40px), 620px';
  };
}

export default defineConfig({
  site: 'https://kevinaleman.com',
  integrations: [
    { name: 'sitemap-build-directory', hooks: {
      'astro:build:done': async ({ dir }) => {
        buildDirectory = dir;
        await copyFile(new URL('redirects.txt', dir), new URL('_redirects', dir));
        await copyFile(new URL('headers.txt', dir), new URL('_headers', dir));
      },
    } },
    sitemap({
      // List each indexable page at its public canonical URL, including ?lang=es rewrites.
      serialize: async (item) => {
        const path = new URL(item.url).pathname.replace(/\/?$/, '/');
        try {
          const html = await readFile(new URL(`.${path}index.html`, buildDirectory), 'utf8');
          if (/<meta name="robots" content="noindex\b/.test(html)) return undefined;
          const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
          return canonical ? { ...item, url: canonical } : undefined;
        } catch (error) {
          if (error.code === 'ENOENT') return item;
          throw error;
        }
      },
    }),
  ],
  markdown: {
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark' },
      wrap: true,
    },
    // readingTime first so its word count ignores the injected card markup.
    remarkPlugins: [readingTime, remarkFigures, remarkEmbed, articleImages],
  },
});
