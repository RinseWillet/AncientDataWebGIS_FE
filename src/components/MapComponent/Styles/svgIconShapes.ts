/**
 * Parameterized inline-SVG shape generators for site-type marker icons
 * (E16). Each returns raw SVG markup on a `viewBox="0 0 32 32"` canvas -
 * the same 32x32 convention the PNG icons they replace used, so a type's
 * previously-tuned glyph-fill percentage (e.g. settS 31%, sett 23%, psett
 * 16%) carries over directly as `sizePercent` here.
 *
 * Shapes carry no colours of their own: their classes are painted by
 * `mapSymbols.css` from the theme tokens, so markers and legend follow
 * Day/Night/Hercules without being rebuilt. A certain identification is drawn
 * solid, a merely possible one as an outline (E5-4).
 *
 * The parameterized "family" shapes (square/triangle/diamond/dome/circle/
 * cross/portal) cover every geometric site type. The bespoke pictogram
 * shapes below them are non-parameterized, one-off recreations of their
 * PNG predecessor's silhouette (city/cem/watchtower/sanctuary/milestone).
 */

const CANVAS = 32;
const CENTER = CANVAS / 2;

interface ShapeOptions {
  /** False draws the shape as an outline: the identification is only possible. */
  certain?: boolean;
  /** How much of the 32x32 canvas the shape's bounding box fills, e.g. 31 for the baseline. */
  sizePercent: number;
}

const svgWrap = (inner: string): string =>
  `<svg xmlns="http://www.w3.org/2000/svg" class="site-symbol" viewBox="0 0 ${CANVAS} ${CANVAS}">${inner}</svg>`;

const areaClass = (certain = true): string =>
  certain ? 'site-symbol__solid' : 'site-symbol__hollow';

const halfSize = (sizePercent: number): number => (CANVAS * sizePercent) / 100 / 2;

/** A stroked element, drawn twice so it gets the same contrasting edge as the solid shapes. */
const edgedStroke = (element: string, width: number): string =>
  `<${element} class="site-symbol__edge" stroke-width="${width + 2}" />` +
  `<${element} class="site-symbol__line" stroke-width="${width}" />`;

/** A rectangle as path data. Shapes built from several rectangles go into one path, so that the
 * edge of one part is never painted over another. */
const rectPath = (x: number, y: number, width: number, height: number): string =>
  `M${x} ${y}h${width}v${height}h${-width}Z`;

const solidPath = (...parts: string[]): string =>
  `<path class="site-symbol__solid" d="${parts.join('')}" />`;

/** A light detail inside a solid shape. */
const cutRect = (x: number, y: number, width: number, height: number): string =>
  `<rect class="site-symbol__cut" x="${x}" y="${y}" width="${width}" height="${height}" />`;

const square = (half: number, className: string): string =>
  `<rect class="${className}" x="${CENTER - half}" y="${CENTER - half}" width="${half * 2}" height="${half * 2}" />`;

/** A square, centered, matching sett/psett's shape family. */
export const svgSquare = ({ certain, sizePercent }: ShapeOptions): string =>
  svgWrap(square(halfSize(sizePercent), areaClass(certain)));

/** A solid square with a light core: stone buildings, told apart from a plain settlement by
 * more than size alone. */
export const svgCoredSquare = ({ sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  const core = half * 0.35;
  return svgWrap(
    square(half, areaClass()) + cutRect(CENTER - core, CENTER - core, core * 2, core * 2)
  );
};

/** An upward triangle, matching castellum/pos_castellum's shape family. */
export const svgTriangle = ({ certain, sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  const top = CENTER - half;
  const bottom = CENTER + half;
  return svgWrap(
    `<polygon class="${areaClass(certain)}" points="${CENTER},${top} ${CENTER + half},${bottom} ${CENTER - half},${bottom}" />`
  );
};

/** A diamond (rotated square), matching villa/pvilla's shape family. */
export const svgDiamond = ({ certain, sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  return svgWrap(
    `<polygon class="${areaClass(certain)}" points="${CENTER},${CENTER - half} ${CENTER + half},${CENTER} ${CENTER},${CENTER + half} ${CENTER - half},${CENTER}" />`
  );
};

/** A nested square (outer outline frame, gap, solid inner square), matching
 * legfort.png's actual "walled fortress" double-frame silhouette - confirmed
 * by pixel inspection, not the plain single square first assumed. */
export const svgNestedSquare = ({ sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  const frame = `rect x="${CENTER - half}" y="${CENTER - half}" width="${half * 2}" height="${half * 2}"`;
  return svgWrap(edgedStroke(frame, 2) + square(half * 0.45, areaClass()));
};

/** A rounded dome/mound arc, matching tum/ptum's shape family (a barrow silhouette). */
export const svgDome = ({ certain, sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  const baseY = CENTER + half * 0.6;
  return svgWrap(
    `<path class="${areaClass(certain)}" d="M ${CENTER - half} ${baseY} A ${half} ${half * 0.9} 0 0 1 ${CENTER + half} ${baseY} Z" />`
  );
};

/** A circle/dot, used for histSett. */
export const svgCircle = ({ certain, sizePercent }: ShapeOptions): string =>
  svgWrap(
    `<circle class="${areaClass(certain)}" cx="${CENTER}" cy="${CENTER}" r="${halfSize(sizePercent)}" />`
  );

/** An X/cross mark, used for the generic `site` fallback. */
export const svgCross = ({ sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  const low = CENTER - half;
  const high = CENTER + half;
  const strokes = `path d="M${low} ${low}L${high} ${high}M${high} ${low}L${low} ${high}"`;
  return svgWrap(edgedStroke(strokes, Math.max(1.5, half * 0.3)));
};

/** A deck-on-two-piers bridge silhouette, matching this session's bridge.png redesign. */
export const svgPortal = ({ sizePercent }: ShapeOptions): string => {
  const half = halfSize(sizePercent);
  const x0 = CENTER - 1.15 * half;
  const x1 = CENTER + 1.15 * half;
  const y0 = CENTER - 0.75 * half;
  const y1 = CENTER + 0.75 * half;
  const deckH = (y1 - y0) * 0.28;
  const pierW = (x1 - x0) * 0.22;
  const pierH = y1 - (y0 + deckH);
  return svgWrap(
    solidPath(
      rectPath(x0, y0, x1 - x0, deckH),
      rectPath(x0, y0 + deckH, pierW, pierH),
      rectPath(x1 - pierW, y0 + deckH, pierW, pierH)
    )
  );
};

// ---- Bespoke pictogram shapes (non-parameterized, one per type) ----

/** A ring with a dot in it, matching city.png's "autonomous city" bullseye. */
export const svgConcentricCircles = (): string =>
  svgWrap(
    edgedStroke(`circle cx="${CENTER}" cy="${CENTER}" r="7"`, 1.5) +
      `<circle class="site-symbol__solid" cx="${CENTER}" cy="${CENTER}" r="2" />`
  );

/** A plus/cross sign, matching cemetery.png. */
export const svgPlus = (): string => {
  const half = 6;
  const w = 2;
  return svgWrap(
    solidPath(
      rectPath(CENTER - w / 2, CENTER - half, w, half * 2),
      rectPath(CENTER - half, CENTER - w / 2, half * 2, w)
    )
  );
};

/** A crenellated tower box (3 merlons over a base), matching watchtower.png. */
export const svgTower = (): string => {
  const bodyX0 = CENTER - 5;
  const bodyX1 = CENTER + 5;
  const bodyY0 = CENTER - 2;
  const bodyY1 = CENTER + 7;
  const merlonW = 2.4;
  const merlonH = 3;
  const merlonY = bodyY0 - merlonH;
  const gap = (bodyX1 - bodyX0 - merlonW * 3) / 2;
  const merlonXs = [bodyX0, bodyX0 + merlonW + gap, bodyX1 - merlonW];
  return svgWrap(
    solidPath(
      rectPath(bodyX0, bodyY0, bodyX1 - bodyX0, bodyY1 - bodyY0),
      ...merlonXs.map((x) => rectPath(x, merlonY, merlonW, merlonH))
    ) + cutRect(CENTER - 0.75, CENTER, 1.5, bodyY1 - CENTER)
  );
};

/** A triangular pediment over columns, matching sanctuary.png's temple silhouette. */
export const svgTemple = (): string => {
  const roofY0 = CENTER - 8;
  const roofY1 = CENTER - 2;
  const baseY = CENTER + 7;
  const columnY = roofY1 + 1.5;
  return svgWrap(
    solidPath(
      `M${CENTER} ${roofY0}L${CENTER + 8} ${roofY1}L${CENTER - 8} ${roofY1}Z`,
      rectPath(CENTER - 7, roofY1, 14, 1.5),
      ...[CENTER - 6, CENTER - 0.75, CENTER + 4.5].map((x) =>
        rectPath(x, columnY, 1.5, baseY - columnY)
      )
    )
  );
};

/** A simplified boat-hull trapezoid, matching ship.png/pship.png. */
export const svgHull = (certain = true): string =>
  svgWrap(
    `<polygon class="${areaClass(certain)}" points="${CENTER - 7},${CENTER - 2} ${CENTER + 7},${CENTER - 2} ${CENTER + 4},${CENTER + 4} ${CENTER - 4},${CENTER + 4}" />`
  );

/** A rounded-top post on a small base, matching milestone.png's bollard silhouette. */
export const svgBollard = (): string => {
  // A slender post with a flat bottom, rounded top only, flush against the
  // base with zero gap. A plain `<rect rx>` rounds all four corners (giving
  // a floating-capsule look with a rounded, disconnected-looking bottom) -
  // this uses a path instead so only the top two corners round.
  const postHalfWidth = 2;
  const postTop = CENTER - 6;
  const postBottom = CENTER + 5;
  const r = postHalfWidth;
  return svgWrap(
    solidPath(
      `M${CENTER - postHalfWidth} ${postBottom}` +
        `L${CENTER - postHalfWidth} ${postTop + r}` +
        `A${r} ${r} 0 0 1 ${CENTER + postHalfWidth} ${postTop + r}` +
        `L${CENTER + postHalfWidth} ${postBottom}Z`,
      rectPath(CENTER - 5, postBottom, 10, 2)
    )
  );
};
