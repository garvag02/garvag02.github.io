// Add a new stop by adding one line. Newest first looks best.
// kind: 'movie' | 'series'   year and note are optional.
export type Stop = {
  title: string;
  kind: 'movie' | 'series';
  year?: number;
  note?: string;
};

export const watched: Stop[] = [
  { title: 'Replace me with a movie', kind: 'movie', year: 2026, note: 'One line on why it stayed with you.' },
  { title: 'Replace me with a webseries', kind: 'series', year: 2026, note: 'Scoring comes later; for now just the story.' },
];