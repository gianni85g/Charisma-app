import Svg, { Circle, Path, G } from "react-native-svg";
import type { ModuleDecorationKind } from "@/utils/moduleVisuals";

interface ModuleDecorationProps {
  kind: ModuleDecorationKind;
  width?: number;
  height?: number;
  color?: string;
  opacity?: number;
}

export function ModuleDecoration({
  kind,
  width = 120,
  height = 110,
  color = "#FFFFFF",
  opacity = 0.85,
}: ModuleDecorationProps) {
  if (kind === "mountain") {
    return (
      <Svg width={width} height={height} viewBox="0 0 120 110">
        <G opacity={opacity}>
          <Circle cx="86" cy="42" r="18" fill={color} opacity={0.55} />
          <Path
            d="M0 95 L34 50 L58 78 L78 58 L120 95 Z"
            fill={color}
            opacity={0.7}
          />
          <Path
            d="M22 95 L52 60 L78 95 Z"
            fill={color}
            opacity={0.85}
          />
        </G>
      </Svg>
    );
  }
  if (kind === "wave") {
    return (
      <Svg width={width} height={height} viewBox="0 0 120 110">
        <G opacity={opacity}>
          <Circle cx="92" cy="34" r="14" fill={color} opacity={0.5} />
          <Path
            d="M0 70 Q30 40 60 70 T120 70"
            stroke={color}
            strokeWidth={4}
            fill="none"
            opacity={0.55}
          />
          <Path
            d="M0 88 Q30 58 60 88 T120 88"
            stroke={color}
            strokeWidth={5}
            fill="none"
            opacity={0.85}
          />
        </G>
      </Svg>
    );
  }
  return (
    <Svg width={width} height={height} viewBox="0 0 120 110">
      <G opacity={opacity}>
        <Circle cx="48" cy="55" r="34" stroke={color} strokeWidth={4} fill="none" opacity={0.55} />
        <Circle cx="78" cy="55" r="34" stroke={color} strokeWidth={5} fill="none" opacity={0.85} />
        <Circle cx="63" cy="22" r="6" fill={color} opacity={0.6} />
      </G>
    </Svg>
  );
}
