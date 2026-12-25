import type { APIRoute } from 'astro';
import { getCollection, type CollectionEntry } from 'astro:content';
import { card } from '../../lib/card';
import { photosFor } from '../../lib/photos';
import { plainText } from '../../lib/text';

const COLORS = { note: '#ff6a3d', poem: '#8f9bff', shayri: '#e6ff4d' };

export async function getStaticPaths() {
  const posts = await getCollection('blog');
  return [
    { params: { slug: 'site' }, props: {} },
    ...posts.map((post) => ({ params: { slug: post.id }, props: { post } })),
  ];
}

export const GET: APIRoute<{ post?: CollectionEntry<'blog'> }> = ({ props: { post } }) => {
  if (!post) return card({ title: 'Garv Agarwal', lines: 'Poems, shayri and notes.', label: 'Words, dated', color: COLORS.note });
  const { title, type, description } = post.data;
  const opening = plainText(post.body ?? '').split('\n').filter(Boolean).slice(0, 2).map((l) => (l.length > 60 ? l.slice(0, 57) + '…' : l)).join('\n');
  return card({
    title, label: type[0].toUpperCase() + type.slice(1), color: COLORS[type],
    lines: type === 'note' ? (description ?? opening) : opening,
    photo: photosFor(post.id).coverPath,
  });
};
