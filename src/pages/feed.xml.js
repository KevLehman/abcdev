import rss from '@astrojs/rss';
import { feedItems } from '../lib/feed-items.mjs';

export async function GET(context) {
  return rss({
    title: "Kev's logbook — Kevin Aleman",
    description: 'A logbook of code, games, and life.',
    site: context.site,
    items: await feedItems('en', context.site),
  });
}
