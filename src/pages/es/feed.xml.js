import rss from '@astrojs/rss';
import { feedItems } from '../../lib/feed-items.mjs';

export async function GET(context) {
  return rss({
    title: 'Bitácora de Kevin Aleman',
    description: 'Una bitácora sobre código, juegos y vida.',
    site: context.site,
    customData: '<language>es</language>',
    items: await feedItems('es', context.site),
  });
}
