# Personal Blogsite

## Project
- Local folder: C:\Personal_Blogsite
- Site identity: Garv Agarwal
- Stack: Astro, TypeScript, Markdown/MDX
- Git remote: https://github.com/garvag02/garvag02.github.io.git (branch main)
- Public URL: https://garvag02.github.io/
- Deployment: GitHub Pages via .github/workflows/deploy.yml on pushes to main.

## Current state (working model, Dec 2026)
One shared shell and one stylesheet. Layout and styling are deliberately simple so they can be redesigned later.
- src/layouts/Base.astro: page shell used by every page (head, header, main, footer).
- src/layouts/BlogPost.astro: single post page (poems/notes as prose, shayri as verse plus a Meaning drop-down).
- src/styles/global.css: all styling, in numbered sections. Colour tokens are at the top.
- src/consts.ts: site title, description, GitHub link, post types (Note/Poem/Shayri) and ink colours.
- src/components: Header (nav and dark/light toggle), Footer (ink swatches), PostCard, FormattedDate, WatchQuest, BaseHead.
- Pages: / (hero, stats, latest 4), /blog (all writing, filter chips and search), /about (with Watch quest), 404, rss.xml.

## Adding content
- New post: add a .md file in src/content/blog with title, pubDate, optional description, and type: note | poem | shayri (default note).
- Shayri: put the verse in the body, and the English meaning in the `meaning:` frontmatter field.
- Poem stanzas: wrap each in <p class="stanza"> so line breaks are kept.
- Watch quest: add a line to src/data/watched.ts (two placeholder entries are still there).

## Theme
Dark by default, follows the device's light/dark setting, and the header button overrides it (saved in the browser). The footer swatches change the ink colour (also saved).

## Working conventions
- Run npm run build before committing; review git status and git diff before pushing.
- Do not commit dist/ or .astro/ (both are in .gitignore).
- Fonts (Unbounded, Manrope) load from Google Fonts in BaseHead.astro.

## Not designed yet
Typography scale, spacing, card styles, post page layout, About page content, Watch quest scoring, and a real watched list.
