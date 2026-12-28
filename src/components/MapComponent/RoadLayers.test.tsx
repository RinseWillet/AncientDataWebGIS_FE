import { cleanup, fireEvent, render } from '@testing-library/react';
import { MapContainer } from 'react-leaflet';
import L from 'leaflet';
import { afterEach, describe, expect, it, vi } from 'vitest';
import RoadLayers from './RoadLayers';
import { roadHaloStyle } from './Styles/roadStyles';
import type { Theme } from '../../theme/useTheme';

const road = (id: number): GeoJSON.Feature => ({
  type: 'Feature',
  properties: { id, type: 'road' },
  geometry: {
    type: 'LineString',
    coordinates: [
      [5.8, 51.8 + id / 100],
      [5.9, 51.8 + id / 100],
    ],
  },
});

const data: GeoJSON.FeatureCollection = {
  type: 'FeatureCollection',
  features: [road(1), road(2)],
};

interface RenderOptions {
  theme?: Theme;
  selectedRoadId?: number | null;
  onRoadClick?: () => void;
}

const renderRoads = ({ theme = 'day', selectedRoadId = null, onRoadClick }: RenderOptions = {}) => {
  const layersRef = { current: {} as Record<string | number, L.Layer> };
  const { container } = render(
    <MapContainer center={[51.8, 5.85]} zoom={11}>
      <RoadLayers
        data={data}
        theme={theme}
        selectedRoadId={selectedRoadId}
        layersRef={layersRef}
        onRoadClick={onRoadClick}
      />
    </MapContainer>
  );
  // Drawn bottom-up: two halos, then two casings, then two lines.
  const paths = Array.from(container.querySelectorAll('.leaflet-overlay-pane path'));
  return { paths, halos: paths.slice(0, 2), lines: paths.slice(4), layersRef };
};

describe('RoadLayers', () => {
  afterEach(cleanup);

  it('draws halo, casing and line, and remembers the line of each road', () => {
    const { paths, lines, layersRef } = renderRoads();

    expect(paths).toHaveLength(6);
    expect(lines[0]).toHaveAttribute('stroke', '#F2E6C9');
    expect(Object.keys(layersRef.current)).toEqual(['1', '2']);
  });

  it('shows the halo of the selected road only', () => {
    const { halos } = renderRoads({ selectedRoadId: 2 });

    expect(halos[0]).toHaveAttribute('stroke-opacity', '0');
    expect(halos[1]).toHaveAttribute('stroke-opacity', String(roadHaloStyle('day', true).opacity));
  });

  it('selects a road from its line or from the wider band around it', () => {
    const onRoadClick = vi.fn();
    const { halos, lines } = renderRoads({ onRoadClick });

    fireEvent.click(lines[0]);
    fireEvent.click(halos[0]);

    expect(onRoadClick).toHaveBeenCalledTimes(2);
  });

  it('ignores clicks where roads are not selectable', () => {
    const { lines } = renderRoads();

    expect(() => fireEvent.click(lines[0])).not.toThrow();
  });
});
