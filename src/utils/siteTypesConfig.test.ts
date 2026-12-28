import { describe, it, expect } from 'vitest';
import { getSiteIcon, siteTypeEntries } from './siteTypesConfig';

const UNCERTAIN_TYPES = ['pos_castellum', 'ptum', 'pvilla', 'psett', 'pship'];

describe('getSiteIcon', () => {
  it('resolves ptum (possible barrow) to a different icon than tum (confirmed barrow)', () => {
    // (E16) Site-type icons are inline-SVG DivIcons, not image-based Icons -
    // the distinguishing content is the SVG markup (`options.html`), not an
    // `iconUrl` (DivIcon has none).
    const ptumIcon = getSiteIcon('ptum');
    const tumIcon = getSiteIcon('tum');

    expect(ptumIcon.options.html).not.toBe(tumIcon.options.html);
  });

  it('falls back to the generic site icon for an unknown type', () => {
    expect(getSiteIcon('watermill')).toBe(getSiteIcon('site'));
  });
});

describe('site certainty', () => {
  it('marks only the "possible" types as uncertain', () => {
    const uncertain = siteTypeEntries.filter((entry) => !entry.certain).map((entry) => entry.type);

    expect(uncertain.sort()).toEqual([...UNCERTAIN_TYPES].sort());
  });

  it('outlines uncertain types and leaves the others solid', () => {
    siteTypeEntries.forEach(({ type, certain, svg }) => {
      expect(svg.includes('site-symbol__hollow'), type).toBe(!certain);
    });
  });

  it('keeps a plain settlement and one with stone buildings apart by more than size', () => {
    const svgOf = (type: string) => siteTypeEntries.find((entry) => entry.type === type)!.svg;

    expect(svgOf('settS')).toContain('site-symbol__cut');
    expect(svgOf('sett')).not.toContain('site-symbol__cut');
  });

  it('leaves the colours to the theme', () => {
    siteTypeEntries.forEach(({ type, svg }) => {
      expect(svg, type).not.toMatch(/(fill|stroke)="/);
    });
  });
});
