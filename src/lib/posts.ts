import { getCollection, type CollectionEntry } from 'astro:content';
import type { SectionId } from './sections';

export type Post = CollectionEntry<'posts'>;

/** Published posts, newest first. Drafts show up in `npm run dev` only. */
export async function getPosts(section?: SectionId): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    ({ data }) => (import.meta.env.DEV || !data.draft) && (!section || data.section === section),
  );
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** The pinned piece for the home page: newest with `featured: true`, else the newest post. */
export function pickFeatured(posts: Post[]): Post | undefined {
  return posts.find((p) => p.data.featured) ?? posts[0];
}

export function postHref(post: Post): string {
  return `/${post.data.section}/${post.id}/`;
}

export function formatDate(date: Date): string {
  return date.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
}

export function readingTime(body: string | undefined): string {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return `${Math.max(1, Math.round(words / 230))} min read`;
}

/** First line of a poem's body, stripped of Markdown, for listings. */
export function firstLine(body: string | undefined): string {
  const line = (body ?? '')
    .split('\n')
    .map((l) => l.trim())
    .find((l) => l && !l.startsWith('<!--') && !l.startsWith('#'));
  return (line ?? '').replace(/[*_`>]/g, '').replace(/\\$/, '').trim();
}

/** What to show under a title in a listing: the dek, or a poem's first line. */
export function teaser(post: Post): string {
  if (post.data.kind === 'poem') return post.data.description || firstLine(post.body);
  return post.data.description;
}

export function tagSlug(tag: string): string {
  return tag.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
}

/** All tags with how many posts use each, most used first. */
export function tagCounts(posts: Post[]): { name: string; slug: string; count: number }[] {
  const map = new Map<string, { name: string; slug: string; count: number }>();
  for (const post of posts) {
    for (const name of post.data.tags) {
      const slug = tagSlug(name);
      const entry = map.get(slug) ?? { name, slug, count: 0 };
      entry.count++;
      map.set(slug, entry);
    }
  }
  return [...map.values()].sort((a, b) => b.count - a.count || a.name.localeCompare(b.name));
}

export const kindLabel: Record<Post['data']['kind'], string> = {
  essay: 'Essay',
  'op-ed': 'Op-ed',
  note: 'Note',
  story: 'Story',
  poem: 'Poem',
};
