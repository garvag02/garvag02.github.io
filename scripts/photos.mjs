// Turns originals in photos/<post-name>/ into web-ready copies in src/assets/photos/<post-name>/.
// Rotates upright, caps the long side at 2000px and drops all metadata (including GPS).
import { readdir, mkdir, stat, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const IN = 'photos', OUT = 'src/assets/photos';
const folders = existsSync(IN) ? (await readdir(IN, { withFileTypes: true })).filter((d) => d.isDirectory()) : [];

for (const { name } of folders) {
  const slug = name.toLowerCase();
  const files = (await readdir(path.join(IN, name))).filter((f) => /\.(jpe?g|png|webp)$/i.test(f));
  const skipped = (await readdir(path.join(IN, name))).filter((f) => /\.(heic|heif)$/i.test(f));
  if (skipped.length) console.warn(`[photos] ${name}: HEIC is not supported, save as JPG: ${skipped.join(', ')}`);
  if (!existsSync(`src/content/blog`) || !(await readdir('src/content/blog')).some((f) => f.replace(/\.mdx?$/, '').toLowerCase() === slug))
    console.warn(`[photos] ${name}: no post with this file name, so these will not show`);
  await mkdir(path.join(OUT, slug), { recursive: true });
  const made = new Set();
  for (const f of files) {
    const src = path.join(IN, name, f);
    const outName = path.parse(f).name.toLowerCase().replace(/[^a-z0-9-]+/g, '-') + '.jpg';
    const out = path.join(OUT, slug, outName);
    made.add(outName);
    if (existsSync(out) && (await stat(out)).mtimeMs >= (await stat(src)).mtimeMs) continue;
    await sharp(src).rotate().resize(2000, 2000, { fit: 'inside', withoutEnlargement: true })
      .flatten({ background: '#ffffff' }).jpeg({ quality: 84 }).toFile(out);
    console.log(`[photos] ${src} -> ${out}`);
  }
  // a photo removed from a folder you still have is removed from the site too
  for (const f of await readdir(path.join(OUT, slug))) if (!made.has(f)) await rm(path.join(OUT, slug, f));
}
