import { describe, expect, it } from 'vitest';
import { roadCasingStyle, roadHaloStyle, roadLineStyle } from './roadStyles';
import { roadTypeEntries } from '../../../utils/roadTypes';
import type { Theme } from '../../../theme/useTheme';

const themes: Theme[] = ['day', 'night', 'hercules'];

describe('roadLineStyle', () => {
  it.each(themes)('tells the four road types apart by line pattern in %s', (theme) => {
    const patterns = roadTypeEntries.map((entry) => roadLineStyle(entry.type, theme).dashArray);

    expect(patterns[0]).toBeUndefined();
    expect(new Set(patterns).size).toBe(roadTypeEntries.length);
  });

  it('draws a historical record thinner than a road', () => {
    expect(roadLineStyle('hist_rec', 'day').weight).toBeLessThan(
      roadLineStyle('road', 'day').weight!
    );
  });

  it.each(['canal', undefined])('hides the unrecognized type %s', (type) => {
    expect(roadLineStyle(type, 'day')).toEqual({ opacity: 0 });
    expect(roadCasingStyle(type, 'day')).toEqual({ opacity: 0 });
  });
});

describe('roadCasingStyle', () => {
  it('follows the pattern of the line it sits under', () => {
    expect(roadCasingStyle('possible road', 'night').dashArray).toBe(
      roadLineStyle('possible road', 'night').dashArray
    );
  });

  it('is left out in Hercules and under historical records', () => {
    expect(roadCasingStyle('road', 'hercules')).toEqual({ opacity: 0 });
    expect(roadCasingStyle('hist_rec', 'day')).toEqual({ opacity: 0 });
  });
});

describe('roadHaloStyle', () => {
  it('shows only around the selected road', () => {
    expect(roadHaloStyle('day', true).opacity).toBeGreaterThan(0);
    expect(roadHaloStyle('day', false).opacity).toBe(0);
  });
});
