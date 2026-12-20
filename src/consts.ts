// Site-wide settings. Change the text here and it updates everywhere.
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
