// Add a new stop by adding one line at the top (newest first looks best).
//   kind:  'movie' | 'series'
//   year, note, score are optional. score counts out of SCORE_MAX (see src/consts.ts).
//   soon: true marks a "reserved seat" placeholder. It is left out of the counts.
// Delete the two reserved seats below once you have real entries.
export type Stop = {
  title: string;
  kind: 'movie' | 'series';
  year?: number;
  note?: string;
  score?: number;
  soon?: boolean;
};

export const watched: Stop[] = [
  { title: 'A film worth a flag', kind: 'movie', year: 2026, soon: true,
    note: 'This seat is reserved. Open src/data/watched.ts and give it a real title and one honest line about why it stayed.' },
  { title: 'A series worth a late night', kind: 'series', year: 2026, soon: true,
    note: 'Also reserved. Scores are optional, so the story alone is enough for now.' },
];
