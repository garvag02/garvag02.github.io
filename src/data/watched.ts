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
  { title: 'Me Before You', kind: 'movie', year: 2016, soon: true,
    note: 'This movie not only fixates on the point of precious life, but also instantiates the importance of meaningful relations and respect value of bond.' },
  { title: 'Prahaar', kind: 'movie', year: 2026, soon: true,
    note: 'Great Movie, Amazing performance. Keeps you involved till the last minute.' },
  { title: 'Avengers Doomsday', kind: 'movie', year: 2026, soon: true,
    note: 'Fancy budget, but does not meet Marvel standards, feels too rushed.' },
  { title: 'Dhindora', kind: 'series', year: 2026, soon: true,
    note: 'A Light hearted quick watch. Feels like a present for BB fans!' },
];
