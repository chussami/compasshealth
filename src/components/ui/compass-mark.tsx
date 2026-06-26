import Svg, { Circle, Path, Rect } from 'react-native-svg';

type Props = {
  size?: number;
  /** Ring / needle / tick colour. */
  color?: string;
  /** Centre dot colour — usually the background behind the mark. */
  centerColor?: string;
  /** Left/right cardinal ticks. Hidden at very small sizes for legibility. */
  ticks?: boolean;
};

/**
 * Compass Health logo mark (from the "Compass Health App Logo" design).
 * A ring with cardinal ticks, a rotated four-point needle, and a centre dot.
 */
export function CompassMark({
  size = 40,
  color = '#3FA8E3',
  centerColor = '#fff',
  ticks = true,
}: Props) {
  return (
    <Svg width={size} height={size} viewBox="0 0 100 100" fill="none">
      <Circle cx={50} cy={50} r={44} stroke={color} strokeWidth={5} />
      {ticks ? (
        <>
          <Rect x={8} y={48} width={10} height={4} rx={2} fill={color} />
          <Rect x={82} y={48} width={10} height={4} rx={2} fill={color} />
        </>
      ) : null}
      <Path
        d="M50 12 L56.5 43.5 L73 50 L56.5 56.5 L50 88 L43.5 56.5 L27 50 L43.5 43.5 Z"
        fill={color}
        rotation={9}
        originX={50}
        originY={50}
      />
      <Circle cx={50} cy={50} r={5} fill={centerColor} />
    </Svg>
  );
}
