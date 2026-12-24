import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  return posts
    .filter((post) => (import.meta.env.PROD ? post.data.draft !== true : true))
    .sort((a, b) => {
      const diff = b.data.pubDate.getTime() - a.data.pubDate.getTime();
      return diff !== 0 ? diff : a.id.localeCompare(b.id);
    });
}

export function getPostHref(post: Post): string {
  return `/posts/${post.id}/`;
}

export function getExcerpt(post: Post, maxLength = 120): string {
  if (post.data.description?.trim()) return post.data.description.trim();
  const text = (post.body ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^)]*\)/g, ' ')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/^\s{0,3}#{1,6}\s+/gm, '')
    .replace(/<[^>]+>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return text.length <= maxLength ? text : `${text.slice(0, maxLength)}…`;
}
