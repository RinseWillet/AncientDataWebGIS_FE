import type { Theme } from '../../theme/useTheme';

const SLICE_COLORS = [
  '#8884d8',
  '#82ca9d',
  '#ffc658',
  '#ff7c7c',
  '#8dd1e1',
  '#d084d0',
  '#82d982',
  '#ffb347',
];

/** Hercules has no colours to tell slices apart, so it uses these patterns (see HerculesPatterns). */
export const SLICE_PATTERNS = [
  'solid',
  'diagonal',
  'dots',
  'horizontal',
  'cross',
  'back-diagonal',
  'vertical',
  'dim',
] as const;

export type SlicePattern = (typeof SLICE_PATTERNS)[number];

export const patternId = (pattern: SlicePattern): string => `hercules-fill-${pattern}`;

/** The fill of the pie slice at `index`; both lists repeat when there are more slices. */
export const sliceFill = (theme: Theme, index: number): string =>
  theme === 'hercules'
    ? `url(#${patternId(SLICE_PATTERNS[index % SLICE_PATTERNS.length])})`
    : SLICE_COLORS[index % SLICE_COLORS.length];
