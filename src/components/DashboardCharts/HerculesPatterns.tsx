import { ReactNode } from 'react';
import { patternId, SLICE_PATTERNS, SlicePattern } from './chartFills';

const TILE = 8;
const BRIGHT = 'var(--g4)';

const line = (d: string) => <path d={d} stroke={BRIGHT} strokeWidth="2" fill="none" />;
const fill = (color: string) => <rect width={TILE} height={TILE} fill={color} />;

const drawings: Record<SlicePattern, ReactNode> = {
  solid: fill(BRIGHT),
  diagonal: line('M-2 2L2 -2M0 8L8 0M6 10L10 6'),
  dots: <circle cx="4" cy="4" r="1.8" fill={BRIGHT} />,
  horizontal: line('M0 4H8'),
  cross: line('M0 4H8M4 0V8'),
  'back-diagonal': line('M-2 6L2 10M0 0L8 8M6 -2L10 2'),
  vertical: line('M4 0V8'),
  dim: fill('var(--g2)'),
};

/** The pattern fills the pie charts refer to. Kept outside the charts, so it has to stay in the
 * document (zero-sized rather than `display: none`, which would disable the patterns). */
const HerculesPatterns = () => (
  <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
    <defs>
      {SLICE_PATTERNS.map((pattern) => (
        <pattern
          key={pattern}
          id={patternId(pattern)}
          width={TILE}
          height={TILE}
          patternUnits="userSpaceOnUse"
        >
          {fill('var(--g0)')}
          {drawings[pattern]}
        </pattern>
      ))}
    </defs>
  </svg>
);

export default HerculesPatterns;
