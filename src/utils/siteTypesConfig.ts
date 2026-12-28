import { DivIcon } from 'leaflet';
import { makeSvgIcon } from '../components/MapComponent/Styles/markerStyles';
import {
  svgBollard,
  svgCircle,
  svgConcentricCircles,
  svgCoredSquare,
  svgCross,
  svgDiamond,
  svgDome,
  svgHull,
  svgNestedSquare,
  svgPlus,
  svgPortal,
  svgSquare,
  svgTemple,
  svgTower,
  svgTriangle,
} from '../components/MapComponent/Styles/svgIconShapes';

/**
 * To add, rename, or restyle a site type: edit `siteTypeEntries` below only.
 * - New type: pick (or add) a shape generator from `svgIconShapes.ts`, add a
 *   row with a unique `type` (the backend's `siteType` code), a `label`, and
 *   build its entry via `svgEntry`; pass `false` as the last argument for a
 *   "possible ..." type.
 * - Rename: change `label`.
 * - Restyle (size): change the shape generator's `sizePercent`; colours come
 *   from the theme (`mapSymbols.css`) - no image file involved (E16).
 * Every consumer (map markers, MapInfoCard, SiteInfo, MapLegend, Dashboard)
 * reads from this array, so nothing else needs to change.
 */
export interface SiteTypeEntry {
  type: string;
  label: string;
  /** False for "possible ..." types, which are drawn as outlines (E5-4). */
  certain: boolean;
  /** Markup of the symbol, shown inline by the legend. */
  svg: string;
  icon: DivIcon;
}

/** Builds one registry row. The live marker (`icon`) and the legend (`svg`)
 * share the same markup, so they can't disagree with each other. */
const svgEntry = (
  type: string,
  label: string,
  draw: (certain: boolean) => string,
  certain = true
): SiteTypeEntry => {
  const svg = draw(certain);
  return { type, label, certain, svg, icon: makeSvgIcon(svg) };
};

const triangle = (certain: boolean) => svgTriangle({ certain, sizePercent: 31 });
const dome = (certain: boolean) => svgDome({ certain, sizePercent: 31 });
const diamond = (certain: boolean) => svgDiamond({ certain, sizePercent: 31 });

/**
 * Canonical `siteType` -> label/symbol registry. This is the single place to
 * touch when adding, renaming, or restyling a site type: add/edit a row here
 * and every consumer (map markers, MapInfoCard, SiteInfo, MapLegend,
 * Dashboard) picks it up automatically.
 */
export const siteTypeEntries: SiteTypeEntry[] = [
  svgEntry('castellum', 'castellum', triangle),
  svgEntry('pos_castellum', 'possible castellum', triangle, false),
  svgEntry('legfort', 'legionary fortress / castra', () => svgNestedSquare({ sizePercent: 44 })),
  svgEntry('watchtower', 'watchtower', svgTower),
  svgEntry('city', 'autonomous city', svgConcentricCircles),
  svgEntry('cem', '(Roman) cemetery', svgPlus),
  svgEntry('ptum', 'possible barrow', dome, false),
  svgEntry('tum', '(Prehistoric?) barrow', dome),
  svgEntry('villa', 'villa', diamond),
  svgEntry('pvilla', 'possible villa', diamond, false),
  // Relative sizes: settS is the baseline (31% canvas fill), sett is 75% of
  // that (23%), psett is 50% of that (16%).
  svgEntry('sett', 'settlement', (certain) => svgSquare({ certain, sizePercent: 23 })),
  svgEntry(
    'psett',
    'possible settlement',
    (certain) => svgSquare({ certain, sizePercent: 16 }),
    false
  ),
  svgEntry('bridge', 'bridge', () => svgPortal({ sizePercent: 23 })),
  svgEntry('histSett', 'settlement attested only by historical sources', () =>
    svgCircle({ sizePercent: 24 })
  ),
  svgEntry('settS', 'settlement with stone buildings', () => svgCoredSquare({ sizePercent: 31 })),
  svgEntry('sanctuary', 'sanctuary', svgTemple),
  svgEntry('ship', 'shipwreck', svgHull),
  svgEntry('pship', 'possible shipwreck', svgHull, false),
  svgEntry('site', 'generic site', () => svgCross({ sizePercent: 31 })),
  svgEntry('milestone', 'milestone', svgBollard),
];

const siteIcon: DivIcon = siteTypeEntries.find((entry) => entry.type === 'site')!.icon;

/** Resolve the marker icon for a given site type, defaulting to the generic site icon. */
export const getSiteIcon = (type?: string): DivIcon =>
  siteTypeEntries.find((entry) => entry.type === type)?.icon ?? siteIcon;

/** Resolve a `siteType` code to its label, defaulting to 'unknown'. */
export const siteTypeConverter = (siteType?: string): string =>
  siteTypeEntries.find((entry) => entry.type === siteType)?.label ?? 'unknown';
