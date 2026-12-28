import { MutableRefObject } from 'react';
import { GeoJSON, LayerGroup } from 'react-leaflet';
import L, { LeafletMouseEvent } from 'leaflet';
import { roadCasingStyle, roadHaloStyle, roadLineStyle } from './Styles/roadStyles';
// Holds the Hercules glow of the road lines.
import './Styles/mapSymbols.css';
import type { Theme } from '../../theme/useTheme';

interface RoadLayersProps {
  data: GeoJSON.FeatureCollection;
  theme: Theme;
  selectedRoadId: string | number | null;
  /** Collects the visible line of each road by id, for zooming to it. */
  layersRef: MutableRefObject<Record<string | number, L.Layer>>;
  /** Omit where roads must not be selectable. */
  onRoadClick?: (event: LeafletMouseEvent) => void;
}

/** The roads, drawn bottom-up as halo, casing and line. */
const RoadLayers = ({ data, theme, selectedRoadId, layersRef, onRoadClick }: RoadLayersProps) => {
  const bindClick = (layer: L.Layer) => {
    if (onRoadClick) layer.on({ click: onRoadClick });
  };

  return (
    <LayerGroup>
      <GeoJSON
        data={data}
        style={(feature) =>
          roadHaloStyle(theme, String(feature?.properties?.id) === String(selectedRoadId))
        }
        onEachFeature={(_feature, layer) => bindClick(layer)}
      />
      <GeoJSON
        data={data}
        style={(feature) => roadCasingStyle(feature?.properties?.type, theme)}
        interactive={false}
      />
      <GeoJSON
        data={data}
        style={(feature) => roadLineStyle(feature?.properties?.type, theme)}
        onEachFeature={(feature, layer) => {
          layersRef.current[feature.properties?.id] = layer;
          bindClick(layer);
        }}
      />
    </LayerGroup>
  );
};

export default RoadLayers;
