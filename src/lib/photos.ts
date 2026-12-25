import type { ImageMetadata } from 'astro';

const all = import.meta.glob<ImageMetadata>('../assets/photos/*/*.jpg', { eager: true, import: 'default' });

/** Photos for a post: "cover" leads, the rest follow in file-name order. */
export function photosFor(slug: string) {
  const list = Object.keys(all)
    .filter((k) => k.split('/').at(-2) === slug.toLowerCase())
    .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const coverKey = list.find((k) => k.endsWith('/cover.jpg')) ?? list[0];
  return {
    coverPath: coverKey?.replace('../', 'src/'),
    cover: coverKey ? all[coverKey] : undefined,
    rest: list.filter((k) => k !== coverKey).map((k) => all[k]),
  };
}
