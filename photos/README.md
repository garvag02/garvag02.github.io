# Drop photos here

One folder per post, named like the post file without `.md`:

    photos/
      untitled-march-2024/
        cover.jpg   <- top of the post and on its share card
        1.jpg       <- shown after the text, in number order
        2.jpg

- JPG, PNG or WebP (not HEIC). Any shape; 1600px or more on the long side looks best.
- With no cover.jpg, the first file is the cover.
- `npm run dev` and `npm run build` prepare them. While dev is already running, use `npm run photos`.
- Commit `src/assets/photos/`. The originals in this folder are never committed.
- To remove one photo, delete it here and run `npm run photos`. To remove all of a post's photos,
  delete both its folder here and `src/assets/photos/<post-name>/`.
