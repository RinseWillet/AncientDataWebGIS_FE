import type { Theme } from '../../theme/useTheme';

export interface DemColorRampStop {
  color: string;
  quantity: number;
  label: string;
}

const labels: [number, string][] = [
  [-25, '-25m (mining district low)'],
  [0, '0m'],
  [25, '25m'],
  [50, '50m'],
  [75, '75m'],
  [100, '100m'],
  [125, '125m'],
  [155, '155m+ (moraine crests)'],
];

const build = (colors: string[]): DemColorRampStop[] =>
  labels.map(([quantity, label], i) => ({ color: colors[i], quantity, label }));

/**
 * DEM elevation ramps for the legend: hand-kept TS mirror of the 8 <ColorMapEntry> stops in the
 * three `docs/redesign/dem/dem-elevation-ramp*.sld` GeoServer styles. Keep in sync by hand if an
 * .sld ramp ever changes.
 */
const demColorRamps: Record<Theme, DemColorRampStop[]> = {
  day: build([
    '#1F2E3A',
    '#3F5E68',
    '#6F8C7E',
    '#97A67E',
    '#B3B07A',
    '#D4B872',
    '#E4D29E',
    '#F4EBD2',
  ]),
  night: build([
    '#0B1016',
    '#1C2A38',
    '#2E4250',
    '#465A55',
    '#66704F',
    '#8C7D4E',
    '#B39B66',
    '#D8C79C',
  ]),
  hercules: build([
    '#040904',
    '#08180C',
    '#0F3319',
    '#1A5A2C',
    '#2C9A4C',
    '#3DD068',
    '#8CFFA6',
    '#D2FFDC',
  ]),
};

const demStyles: Record<Theme, string> = {
  day: 'dem-elevation-ramp',
  night: 'dem-elevation-ramp-night',
  hercules: 'dem-elevation-ramp-hercules',
};

export const demColorRampFor = (theme: Theme): DemColorRampStop[] => demColorRamps[theme];

/** GeoServer style name per theme, passed as the WMS `styles` param. */
export const demStyleFor = (theme: Theme): string => demStyles[theme];
