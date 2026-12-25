// Shared helpers so every page treats posts the same way.
import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog'>;

/** All published posts (drafts left out), newest first. */
export async function getPosts(): Promise<Post[]> {
	const all = await getCollection('blog', ({ data }) => !data.draft);
	return all.sort((a, b) => b.data.pubDate.valueOf() - a.data.pubDate.valueOf());
}

/** Rough reading time in minutes (at least 1). */
export function readingTime(body = ''): number {
	const words = body.replace(/<[^>]+>/g, ' ').split(/\s+/).filter(Boolean).length;
	return Math.max(1, Math.ceil(words / 200));
}

/** Lower-case text used by the search box (title, description, body). */
export function searchText(p: Post): string {
	return [p.data.title, p.data.description ?? '', p.body ?? ''].join(' ').replace(/<[^>]+>/g, ' ').toLowerCase();
}
