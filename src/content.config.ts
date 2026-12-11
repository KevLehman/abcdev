import { defineCollection, z } from 'astro:content';
import { glob, file } from 'astro/loaders';

const articles = defineCollection({
  // The entry id is the public URL path. `slug` frontmatter wins (it preserves
  // the URLs of imported/migrated posts — never change it on existing articles),
  // with the filename as the fallback for new local posts.
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/articles',
    generateId: ({ entry, data }) => {
      const slug = typeof data.slug === 'string' && data.slug ? data.slug : entry.replace(/\.md$/, '').replace(/^es\//, '');
      return data.lang === 'es' ? `es/${slug}` : slug;
    },
  }),
  schema: ({ image }) => z.object({
    idx: z.number().int(),
    title: z.string(),
    date: z.coerce.date(),
    rssUpdated: z.coerce.date().optional(),
    related: z.string().trim().min(1).optional(),
    tags: z.array(z.string()).default([]),
    excerpt: z.string(),
    lang: z.enum(['en', 'es']).default('en'),
    translationOf: z.string().trim().min(1).optional(),
    draft: z.boolean().default(false),
    unlisted: z.boolean().default(false),
    featured: z.boolean().default(false),
    collaboration: z.object({
      name: z.string().trim().min(1),
      url: z.string().url().regex(/^https?:\/\//i).optional(),
    }).optional(),
    series: z.object({
      id: z.string().trim().min(1),
      title: z.string().trim().min(1),
      order: z.number().int().positive(),
    }).optional(),
    featuredImage: image().optional(),
    coverImage: z.string().url().optional(),
    tweet: z.string().optional(),
    canonicalUrl: z.string().url().optional(),
    devtoUrl: z.string().url().optional(),
  }),
});

const talks = defineCollection({
  // Single-document JSON: wrap the file's object as the one entry, id "talks".
  loader: file('src/content/talks/talks.json', {
    parser: (text) => [{ id: 'talks', ...JSON.parse(text) }],
  }),
  schema: z.object({
    talks: z.array(z.object({
      title: z.string(),
      date: z.coerce.date(),
      event: z.string().optional(),
      slug: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
      lang: z.enum(['en', 'es']),
      preview: z.string(),
      summary: z.string().trim().min(1),
      translationOf: z.string().optional(),
      slides: z.array(z.string().min(1)).min(1),
    })),
  }),
});

export const collections = { articles, talks };
