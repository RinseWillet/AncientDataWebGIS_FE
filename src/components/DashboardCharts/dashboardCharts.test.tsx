import { cleanup, render } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { patternId, SLICE_PATTERNS, sliceFill } from './chartFills';
import HerculesPatterns from './HerculesPatterns';
import RoadBar from './RoadBar';
import { roadLineStyle } from '../MapComponent/Styles/roadStyles';

afterEach(cleanup);

describe('sliceFill', () => {
  it.each(['day', 'night'] as const)('uses a colour in %s', (theme) => {
    expect(sliceFill(theme, 0)).toMatch(/^#/);
  });

  it('uses a different pattern per slice in Hercules, repeating when they run out', () => {
    const fills = SLICE_PATTERNS.map((_, index) => sliceFill('hercules', index));

    expect(new Set(fills).size).toBe(SLICE_PATTERNS.length);
    expect(sliceFill('hercules', SLICE_PATTERNS.length)).toBe(fills[0]);
  });
});

describe('HerculesPatterns', () => {
  it('defines every pattern a slice can refer to', () => {
    const { container } = render(<HerculesPatterns />);

    SLICE_PATTERNS.forEach((pattern) => {
      expect(container.querySelector(`#${patternId(pattern)}`), pattern).not.toBeNull();
    });
  });
});

describe('RoadBar', () => {
  const renderBar = (type: string) => {
    const { container } = render(
      <svg>
        <RoadBar x={10} y={0} width={100} height={20} payload={{ type }} />
      </svg>
    );
    return container.querySelector('line')!;
  };

  it('is drawn solid for a road and dashed like the map for a possible road', () => {
    expect(renderBar('road')).not.toHaveAttribute('stroke-dasharray');
    expect(renderBar('possible road')).toHaveAttribute('stroke-dasharray', '25 15');
    expect(renderBar('possible road')).toHaveAttribute(
      'stroke',
      roadLineStyle('possible road', 'hercules').color
    );
  });

  it('stays visible for a road type the map does not know', () => {
    const bar = renderBar('ancient path');

    expect(bar).toHaveAttribute('stroke', 'var(--g2)');
    expect(bar).toHaveAttribute('x2', '110');
  });
});
