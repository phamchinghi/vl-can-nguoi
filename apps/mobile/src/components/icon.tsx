import Svg, { Circle, Path, Rect } from 'react-native-svg';
import { ICONS, ICON_VIEWBOX, type IconName } from '@/constants/icon-paths';
import { ICON_SIZE } from '@/theme/tokens';

interface IconProps {
  name: IconName;
  color: string;
  size?: number;
  isFilled?: boolean;
}

type Shape = (typeof ICONS)[IconName];

function ShapeBasics({ shape }: { shape: Shape }) {
  const circles = 'circles' in shape ? shape.circles : [];
  const rects = 'rects' in shape ? shape.rects : [];
  return (
    <>
      {circles.map(([cx, cy, r]) => (
        <Circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} strokeWidth={shape.strokeWidth} />
      ))}
      {rects.map((rect) => (
        <Rect key={rect.x} {...rect} strokeWidth={shape.strokeWidth} />
      ))}
    </>
  );
}

function ShapePaths({ shape }: { shape: Shape }) {
  return (
    <>
      {shape.paths.map((d) => (
        <Path
          key={d}
          d={d}
          strokeWidth={shape.strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </>
  );
}

export function Icon({ name, color, size = ICON_SIZE.base, isFilled = false }: IconProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox={ICON_VIEWBOX}
      fill={isFilled ? color : 'none'}
      stroke={color}
    >
      <ShapeBasics shape={ICONS[name]} />
      <ShapePaths shape={ICONS[name]} />
    </Svg>
  );
}
