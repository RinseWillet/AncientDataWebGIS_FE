import type { PathOptions } from 'leaflet';
import type { Theme } from '../../../theme/useTheme';
import type { RoadType } from '../../../utils/roadTypes';

/**
 * Roads by evidence - one rule shared by Day, Night and Hercules:
 *   road               -> solid      (excavated / observed)
 *   possible road      -> dashed     (traced, course reconstructed)
 *   hypothetical route -> dotted     (hypothetical)
 *   hist_rec           -> thin dash-dot, muted (historical record only)
 *
 * Day/Night draw a dark casing under a cream line; Hercules drops the casing and adds a glow
 * (mapSymbols.css). Unrecognized types are hidden.
 */
const dash: Record<RoadType, string | undefined> = {
  road: undefined,
  'possible road': '10 6',
  'hypothetical route': '0.1 9', // round line caps turn this into dots
  hist_rec: '6 4 1 4',
};

const palette = {
  day: { line: '#F2E6C9', casing: '#0A0E13', muted: '#5A5E55', halo: '#D7261E' },
  night: { line: '#F2E6C9', casing: '#0B1016', muted: '#9EA9BE', halo: '#D7261E' },
  hercules: { line: '#8CFFA6', casing: 'transparent', muted: '#2C9A4C', halo: '#8CFFA6' },
} as const;

const hidden: PathOptions = { opacity: 0 };

const isRoadType = (type?: string): type is RoadType => type !== undefined && type in dash;

const strokeFor = (type: RoadType): PathOptions => ({
  opacity: 1,
  dashArray: dash[type],
  lineCap: 'round',
  lineJoin: 'round',
});

/** Style of the visible line. */
export const roadLineStyle = (type: string | undefined, theme: Theme): PathOptions => {
  if (!isRoadType(type)) return hidden;
  const colors = palette[theme];
  const isHistoricalRecord = type === 'hist_rec';
  const weight = theme === 'hercules' ? 2.4 : 3.2;
  return {
    ...strokeFor(type),
    color: isHistoricalRecord ? colors.muted : colors.line,
    weight: isHistoricalRecord ? 1.6 : weight,
    className: `road road--${type.replace(' ', '-')}`,
  };
};

/** Style of the casing drawn underneath the line. */
export const roadCasingStyle = (type: string | undefined, theme: Theme): PathOptions => {
  if (!isRoadType(type) || type === 'hist_rec' || theme === 'hercules') return hidden;
  return { ...strokeFor(type), color: palette[theme].casing, weight: 5.6 };
};

/** A wide solid band under the road: visible as a halo when selected, and otherwise an
 * invisible click target that also covers the gaps of a dashed or dotted line. */
export const roadHaloStyle = (theme: Theme, isSelected: boolean): PathOptions => {
  const visibleOpacity = theme === 'hercules' ? 0.25 : 0.3;
  return {
    color: palette[theme].halo,
    weight: 16,
    opacity: isSelected ? visibleOpacity : 0,
    lineCap: 'round',
  };
};
