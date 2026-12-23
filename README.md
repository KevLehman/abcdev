# Kev's logbook — Kevin Aleman's blog

## Agent skills

The skills page and ARD manifest share the entries in `src/data/skills.mjs`. Update that list when skills are added, removed, or changed in the [agent-skills repository](https://github.com/KevLehman/agent-skills).

## Spanish articles

Add a Markdown file under `src/content/articles/es/` with `lang: es` and the usual article frontmatter. Set `translationOf` to the English article's public slug when the article is a translation. A published, listed pair shares the English article path; `?lang=es` selects Spanish. Netlify rewrites that URL to a prerendered Spanish page so link previews see the Spanish metadata. A Spanish-only article uses its own slug. Spanish oEmbed and Markdown endpoints use the `/oembed/es/` and `/markdown/es/` prefixes. Draft and unlisted articles are excluded from the language switcher and public indexes.

Spanish articles have a separate RSS feed at `/es/feed.xml`; the English feed remains at `/feed.xml`.

A personal blog about life, engineering, and games. Built with [Astro](https://astro.build),
styled with a custom "Engineering Logbook" editorial design, and deployed to Netlify.

## Stack

- **Astro** (static output) with content collections for articles and talks
- Hand-written CSS design tokens (no Tailwind), with local sans-serif headings
  and self-hosted Newsreader and JetBrains Mono via `@fontsource`
- **Shiki** for code highlighting, `remark-reading-time` for read times
- RSS via `@astrojs/rss`; sitemap via `@astrojs/sitemap`; contact form via Netlify Forms
- Per-article social share cards rendered at build time with **satori** + **resvg**
  (`src/pages/og/[slug].png.js`); `public/og-default.png` covers the non-article pages
- Client-side ⌘K search palette (`SearchPalette.astro`); a static full-text index
  loads on first use, with an inlined metadata index as a fallback — no backend
- `/stats` — the log in numbers (entries, words, read time, per-year and tag breakdowns)
- Home highlights three entries curated by route in `src/pages/index.astro`, with
  metadata from the content collection, plus curated reading paths and a random
  entry button. Article tags link to the filtered logbook; article recommendations
  prefer a listed `related` article in the same language, then shared tags and publication date.
- Public pages identify Kevin Aleman and his site through JSON-LD; published
  articles include `BlogPosting` data using their canonical URL and share image.
  No modification date is emitted without a recorded editorial update date.
- RSS is linked in the navigation and footer. About includes selected projects.
- Contact submits through Netlify Forms, with `/contact/sent/` as the confirmation
  page. JavaScript adds a sending state and inline errors that preserve the text;
  without JavaScript, the form uses Netlify's native POST and custom success page.

## Develop

Use Node 22.23.4 or newer; `.nvmrc` pins the development version.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build → dist/
npm run preview   # preview the built site
npm run check     # generate Astro types and check TypeScript and .astro files with TS 7
npm run test      # unit tests (vitest)
```

## Content

Articles live in `src/content/articles/*.md`. Frontmatter:

```yaml
idx: 1                       # stable publication number (ascending by date)
title: "…"
date: 2020-10-02T00:00:00Z
# rssUpdated: 2026-12-11T20:43:00Z  # bump only to reissue a post with a fresh RSS ID and feed date
# related: "the-apple-books-data-model-1f8h"  # optional collection ID for Keep reading
slug: "the-beauty-of-node-streams"   # the URL path (overrides the filename)
tags: ["nodejs", "streams"]
excerpt: "…"
draft: false
unlisted: false              # true: accessible by URL, hidden from discovery
featured: false              # legacy flag; Start here is curated by route
series:                      # optional; use the same id/title on every part
  id: js-to-go
  title: "From JavaScript to Go"
  order: 1                   # positive integer; unique within the series
featuredImage: "../../assets/images/stream.jpg"   # local asset, optional
# coverImage: "https://…"    # remote image (dev.to imports), optional
# canonicalUrl / devtoUrl    # set on imported articles
```

`slug` preserves the article's public URL — do not change it for existing posts.
The article schema keeps the frontmatter publication date and sets `dateModified`
from the latest commit to that Markdown file (never before publication). Netlify
builds with full Git history; files without a known revision omit the field.
Use `draft: false` with `unlisted: true` to share a work in progress by its usual
article URL. Unlisted articles are excluded from listings, search, stats, feeds,
recommendations, series navigation, Markdown/oEmbed exports and the sitemap.
Their pages request `noindex, nofollow` and omit canonical links and JSON-LD.
The 404 and contact confirmation pages also request noindex. Anyone with an
unlisted URL can read or share it; this is not access control. `draft: true` still
prevents a page from being built, even when `unlisted` is set. Files in `drafts/` are also outside the content
collection; move one into `src/content/articles/` with complete frontmatter to
make it accessible. Set `unlisted: false` when ready to list it publicly.

Series posts show their position near the title and an ordered list of parts with
previous/next links after the article. Only published parts count toward the
position and total; drafts and unlisted parts are excluded. Navigation appears once two parts are
published. Reading order comes from `series.order`, independent of publication
date. Leave `series` out for standalone posts.
Published parts with duplicate orders or conflicting titles for the same series
ID fail the build with an error identifying the affected entries.

### D2 diagrams

Use a `d2` code fence in any article. The text after `d2` becomes the image's alt
text. Wrap the fence in a `[!FLOW]` figure for a visible caption.

````md
> [!FLOW] Where the request goes
>
> ```d2 The client sends a request to the server over HTTPS.
> client -> server: HTTPS
> ```
````

In an Astro page, import `D2Diagram` from `src/components/D2Diagram.astro` and use
`<D2Diagram source="client -> server: HTTPS" alt="The client connects over HTTPS." />`.
Both forms use [D2](https://d2lang.com/tour/d2js/) to render an SVG image during
the build. Keep the source self-contained. No CLI or client-side script is needed.

### Murder mystery model comparison

The mystery uses prerecorded answers for every combination of up to four clues.
To record a model, put its provider's key in the ignored `.env` file as
`TYPESAFE_API_KEY` or `OPENAI_API_KEY`, then run one of:

```sh
node --env-file-if-exists=.env scripts/record-murder-mystery-models.mjs typesafe jev-latest
node --env-file-if-exists=.env scripts/record-murder-mystery-models.mjs openai MODEL_ID
```

Replace `MODEL_ID` with the model you want to test. Each run makes 163 paid API
requests and writes results only when all succeed.
Check provider pricing before running. The script prints overall and four-clue
accuracy; these are results for one fictional case, not a general benchmark.
Results for an older version of the case are hidden until re-recorded.

Talks are listed in `src/content/talks/talks.json`.
Both indexes link to `/talks/<slug>/` for English and `/es/talks/<slug>/` for Spanish.
Set `lang` and write a short `summary` in the deck's language. For a translated deck,
set `translationOf` to the original deck's slug to link the two pages.
Save the public PDF as `public/talks/<slug>.pdf` and render its pages into
`public/talks/<slug>/` as `1.webp`, `2.webp` and so on. Check slide order, links
and any demos that need a static example. Keep private notes out of the export.
Each entry in `slides` supplies the alt text for the corresponding image.
`preview` points to the cover image. Dates show the last update. Talks stay out of RSS.

## Importing dev.to articles

1. Get your dev.to API key (Settings → Extensions → API Keys).
2. `npm run import:devto # optionally export DEVTO_API_KEY first`
3. Re-run anytime — existing files are skipped when either the slug **or** the
   article title already exists locally, so your hand-migrated posts are not
   duplicated. Pass `-- --force` to overwrite.
   Note: `--force` rewrites existing files and re-assigns `idx` from the current
   max, so it can renumber posts. Prefer the default (skip) for incremental
   imports; only use `--force` for a full re-sync and review the diff.
4. Review the new `src/content/articles/*.md` (and `git status`), then commit.

The blog is the canonical source; imported articles carry a `devtoUrl` that renders
an "also on dev.to ↗" mirror link.

## Analytics

Privacy-friendly, cookieless [GoatCounter](https://www.goatcounter.com/). Set the
`PUBLIC_GOATCOUNTER` environment variable (in the Netlify UI) to your count endpoint,
e.g. `https://abcdev.goatcounter.com/count`. When unset, no analytics script is
emitted, so local dev and previews stay tracking-free. The script also skips
`localhost` on its own. No cookie-consent banner is required.

## Deploy

Netlify runs `npm run build -- --force` with Node 22.23.4 and publishes `dist/`.
Rebuilding the Markdown on each deploy applies embed changes to existing articles.

## DEV canonical synchronization

DEV is a syndication channel; publish the original on https://kevinaleman.com.
Create a key at https://dev.to/settings/extensions (DEV Community API Keys).
Set `DEVTO_API_KEY` in your shell environment or an ignored root `.env` file
(`DEVTO_API_KEY=...`). Never commit or share it. Node 22.23.4 or newer is required.

```bash
npm run devto:sync             # authenticated dry-run; no writes
npm run devto:sync -- --apply  # explicitly apply reviewed changes
```

Uses the official [Forem v1 API](https://developers.forem.com/api/v1):
`GET /api/articles/me/all` with pagination (including drafts), then
`PUT /api/articles/{id}` with only `{ "article": { "canonical_url": "..." } }`.
No body, title, tags, description, or publication state is sent.

Matching prefers an exact local `devtoUrl`, then an existing canonical path
on the current/old site, then exact DEV slug/local route correspondence, then
an exact title match ignoring case and whitespace. Ambiguous matches, conflicting
explicit links, duplicate targets, and local drafts are skipped as `UNMATCHED`.
Targets come from local `slug` (filename fallback), never from DEV titles.
Every target must return HTML successfully on the primary origin at the same path;
failed checks report `INVALID TARGET`. Rows show title, ID, current/proposed URLs,
and `OK`, `UPDATE`, `UNMATCHED`, or `INVALID TARGET`.

For `UNMATCHED`, verify the original manually and set its local `devtoUrl` to the
exact DEV article URL; rerun the dry-run. Do not change established local slugs.
For future syndication, publish/deploy the local post first, set DEV's canonical
URL to `https://kevinaleman.com/<local-slug>/` in its editor, and save its `devtoUrl`
locally. Local pages derive canonical/OG URLs from their actual routes, regardless
of imported canonical metadata. Imports default to the primary domain; do not
set `SITE_URL` to the legacy deployment hostname.

Deploy these changes before applying synchronization. `netlify.toml` redirects
page requests on `kaleman.netlify.app` permanently to the primary
site, preserving paths and query strings. The old HTTPS `/robots.txt` and
`/sitemap.xml` instead serve `public/legacy-robots.txt` and
`public/legacy-sitemap.xml` directly. The legacy sitemap is a migration snapshot
of the old URLs, so Google can discover and recrawl their redirects; do not add
new posts to it. Submit `https://kaleman.netlify.app/sitemap.xml` in the old
Search Console property and the regular sitemap index in the new property.
Redirect warnings for the old sitemap are expected during the move.
In Netlify Domain management, verify
`kevinaleman.com` is the primary domain on the same site that owns
`kaleman.netlify.app`. If the old hostname belongs to a separate Netlify site,
deploy the host-specific redirect rules there too. After deploy, check a real
article path with `curl -I https://kaleman.netlify.app/<local-slug>` for a 301 and
matching primary-domain Location; the primary URL must return 200 without a loop.

## Markdown article exports

Each published article is also available at
`https://kevinaleman.com/markdown/<local-slug>.md`. The static export contains
the title, author, publication date, original HTML URL, and unmodified Markdown
body (without internal frontmatter or page navigation). Article HTML advertises
it with a `rel="alternate"` link of type `text/markdown`. Drafts are excluded.
This provides a lightweight format for readers and agents; it does not guarantee
AI discovery, citations, or inclusion in training. Deploy to make exports live.
