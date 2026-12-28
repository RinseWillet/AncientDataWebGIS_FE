import { roadLineStyle } from '../MapComponent/Styles/roadStyles';

/** How much thicker a bar is than the road line on the map; the dash pattern grows with it. */
const SCALE = 2.5;

interface RoadBarProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  payload?: { type?: string };
}

const scaleDashes = (dashArray?: string): string | undefined =>
  dashArray
    ?.split(' ')
    .map((part) => Number(part) * SCALE)
    .join(' ');

/** A Hercules bar for a road type, drawn in the same line style as that road on the map. A type
 * the map doesn't know gets a dim solid bar, so its number is not lost. */
const RoadBar = ({ x = 0, y = 0, width = 0, height = 0, payload }: RoadBarProps) => {
  const style = roadLineStyle(payload?.type, 'hercules');
  const middle = y + height / 2;

  return (
    <line
      x1={x}
      y1={middle}
      x2={x + width}
      y2={middle}
      stroke={style.color ?? 'var(--g2)'}
      strokeWidth={(style.weight ?? 2.4) * SCALE}
      strokeDasharray={scaleDashes(style.dashArray as string | undefined)}
      strokeLinecap="round"
    />
  );
};

export default RoadBar;
