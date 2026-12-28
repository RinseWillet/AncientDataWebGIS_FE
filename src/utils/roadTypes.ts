export type RoadType = 'road' | 'possible road' | 'hypothetical route' | 'hist_rec';

export interface RoadTypeEntry {
  type: RoadType;
  label: string;
}

/**
 * Canonical road `type` -> label mapping, in the order the legend and Dashboard
 * list them. How each type is drawn lives in
 * `components/MapComponent/Styles/roadStyles.ts`.
 */
export const roadTypeEntries: RoadTypeEntry[] = [
  { type: 'road', label: 'Road' },
  { type: 'possible road', label: 'Possible Road' },
  { type: 'hypothetical route', label: 'Hypothetical Route' },
  { type: 'hist_rec', label: 'Historical Record' },
];
