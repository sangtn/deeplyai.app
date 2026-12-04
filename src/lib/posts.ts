import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;
export type Kind = Post['data']['kind'];

export const SECTION: Record<Kind, { path: 'guides' | 'blog'; name: string; blurb: string }> = {
  guide: { path: 'guides', name: 'Guides', blurb: 'Step-by-step how-tos, fixes and quick answers.' },
  blog: { path: 'blog', name: 'Blog', blurb: 'Stories, opinions and original data from the developer.' },
};

// A post goes live on its `published` date and time. The daily scheduled build picks up new ones.
// `npm run dev` shows scheduled posts too, so they can be checked before they go live.
export async function livePosts(): Promise<Post[]> {
  const now = Date.now();
  const all = await getCollection('posts', (p) => !p.data.draft && (import.meta.env.DEV || p.data.published.getTime() <= now));
  return all.sort((a, b) => b.data.published.getTime() - a.data.published.getTime());
}

export const postUrl = (p: Post) =>
  p.data.app ? `/apps/${p.data.app}/${SECTION[p.data.kind].path}/${p.id}/` : `/${SECTION[p.data.kind].path}/${p.id}/`;

export const postDate = (d: Date) =>
  d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' });
