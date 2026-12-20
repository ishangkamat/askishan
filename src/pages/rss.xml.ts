import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { getPosts, postHref, teaser } from '../lib/posts';
import { SITE_TITLE, SITE_DESCRIPTION } from '../consts';

export async function GET(context: APIContext) {
  const posts = (await getPosts()).filter((p) => !p.data.soon);
  return rss({
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    site: context.site!,
    items: posts.map((post) => ({
      title: post.data.title,
      description: teaser(post),
      pubDate: post.data.date,
      categories: [post.data.section, ...post.data.tags],
      link: postHref(post),
    })),
    customData: '<language>en-us</language>',
  });
}
