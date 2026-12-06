// Scripted saves for the hero. Fictional handles and channels; nothing here
// is fetched. The first five are the ones that make it into the digest.

export type Save = {
  id: string;
  kind: 'x' | 'yt';
  title: string;
  /** "@handle" for X, channel name for YouTube */
  source: string;
  /** video length, YouTube only */
  length?: string;
  /** age label, shown while it's sunk */
  age: string;
  /** 0 (yesterday) … 1 (a year ago): sets how deep and how faded it sits */
  depth: number;
  /** thumbnail / avatar colour token name */
  tone: 'moss' | 'clay' | 'ink' | 'sand' | 'plum' | 'slate';
};

export const DIGEST: Save[] = [
  {
    id: 'd1',
    kind: 'x',
    title: 'Pricing your first SaaS: start higher than feels comfortable',
    source: '@tessa_ships',
    age: 'saved 3 wk ago',
    depth: 0.22,
    tone: 'clay',
  },
  {
    id: 'd2',
    kind: 'yt',
    title: 'A sourdough starter in 7 days, no special flour',
    source: 'Weekend Kitchen',
    length: '18:42',
    age: 'saved 2 mo ago',
    depth: 0.38,
    tone: 'sand',
  },
  {
    id: 'd3',
    kind: 'x',
    title: 'The 4 questions I ask before every design review',
    source: '@jun_writes',
    age: 'saved 6 days ago',
    depth: 0.1,
    tone: 'ink',
  },
  {
    id: 'd4',
    kind: 'yt',
    title: 'Postgres indexes, explained with one coffee shop',
    source: 'Query Plan',
    length: '24:10',
    age: 'saved 4 mo ago',
    depth: 0.5,
    tone: 'moss',
  },
  {
    id: 'd5',
    kind: 'x',
    title: '40 small UI details that make an app feel fast',
    source: '@arto_ui',
    age: 'saved 11 days ago',
    depth: 0.16,
    tone: 'plum',
  },
];

export const SUNK: Save[] = [
  { id: 's1', kind: 'yt', title: 'Learn Spanish while you sleep (8 hours)', source: 'Sleep Lessons', length: '8:00:00', age: 'saved 1 yr ago', depth: 0.95, tone: 'ink' },
  { id: 's2', kind: 'x', title: 'Everything I learned running 100 user interviews', source: '@priya_pm', age: 'saved 5 mo ago', depth: 0.62, tone: 'clay' },
  { id: 's3', kind: 'yt', title: 'The only stretching routine you need', source: 'Desk Body', length: '12:05', age: 'saved 7 mo ago', depth: 0.72, tone: 'slate' },
  { id: 's4', kind: 'x', title: 'My 2026 reading list, part 3 of 4', source: '@marginalia', age: 'saved 9 mo ago', depth: 0.84, tone: 'sand' },
  { id: 's5', kind: 'yt', title: 'Watch this before you buy a mechanical keyboard', source: 'Thocky', length: '16:31', age: 'saved 2 mo ago', depth: 0.42, tone: 'plum' },
  { id: 's6', kind: 'x', title: 'Save this: a two-week plan to finally learn Rust', source: '@ferris_fan', age: 'saved 8 mo ago', depth: 0.78, tone: 'moss' },
  { id: 's7', kind: 'yt', title: 'System design interviews: the full course', source: 'Whiteboard', length: '3:12:48', age: 'saved 1 yr ago', depth: 1, tone: 'ink' },
];
