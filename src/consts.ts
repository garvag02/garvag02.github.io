// Site-wide settings and little bits of copy. Edit the text here and it updates everywhere.
export const SITE_TITLE = 'Garv Agarwal';
export const SITE_DESCRIPTION = 'Poems, shayri and notes on data, kept with their dates.';
export const GITHUB_URL = 'https://github.com/garvag02';

// The three kinds of writing. `color` is a CSS variable defined in global.css.
export const TYPES = {
  note: { label: 'Note', color: 'var(--c-note)' },
  poem: { label: 'Poem', color: 'var(--c-poem)' },
  shayri: { label: 'Shayri', color: 'var(--c-shayri)' },
} as const;

// Ink colours offered in the footer. The first is the default.
export const INKS = [
  { name: 'Orange', value: '#ff6a3d' },
  { name: 'Violet', value: '#8f9bff' },
  { name: 'Lime', value: '#e6ff4d' },
  { name: 'Teal', value: '#3dd6c6' },
] as const;

// Little lines on the homepage. Tap the line to get another one. Add or change freely.
export const LINES = [
  'Ink dries. Thoughts don’t.',
  'Written slowly. Kept honestly.',
  'Some days the poem finds me. Some days I go looking.',
  'A margin is just a room for second thoughts.',
  'Half-finished is still a kind of finished.',
  'Say it plainly first. Make it pretty later.',
  'Every draft is a letter to a slightly later me.',
  'Keep the line you almost deleted.',
  'Quiet pages, loud thoughts.',
  'Dated, so the person who wrote it gets the credit.',
];

// Out of how many does a Watch quest score count? (Scores are optional.)
export const SCORE_MAX = 10;

// Small pieces of copy used around the site
export const COPY = {
  footerLine: 'Written slowly. Kept honestly.',
  emptySearch: 'No ink on that yet. Try another word.',
  notFoundTitle: 'This page left no ink',
  notFoundText: 'It may have moved, or it may never have been written.',
};
