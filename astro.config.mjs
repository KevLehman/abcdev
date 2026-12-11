import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import readingTime from './src/lib/reading-time.mjs';
import remarkEmbed from './src/lib/remark-embed.mjs';
import remarkFigures from './src/lib/remark-figures.mjs';
import { copyFile, readFile } from 'node:fs/promises';

let buildDirectory;

// Article covers are rendered separately. Body images can wait until the reader approaches them.
function lazyBodyImages() {
  return function visit(node) {
    if (node.tagName === 'img') node.properties.loading ??= 'lazy';
    node.children?.forEach(visit);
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
    remarkPlugins: [readingTime, remarkFigures, remarkEmbed],
    rehypePlugins: [lazyBodyImages],
  },
});
