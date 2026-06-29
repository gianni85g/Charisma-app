import { getColorWithAlpha } from "@/utils/color";
import { BrandColors } from "@/constants/theme";

// Module accents are realigned to the logo arcs (ROADMAP §17): Presence = teal,
// Expression = purple, Connection = orange. These are the light-mode (exact
// brand) values; Phase C makes this theme-aware to use the lightened *Dark
// variants on the navy dark theme.
export type ModuleDecorationKind = "mountain" | "wave" | "ring";

export interface ModuleVisual {
  id: number;
  name: "Presence" | "Expression" | "Connection";
  subtitle: string;
  startDay: number;
  endDay: number;
  icon: string;
  gradient: [string, string];
  accent: string;
  tint: string;
  decoration: ModuleDecorationKind;
}

const PRESENCE: ModuleVisual = {
  id: 1,
  name: "Presence",
  subtitle: "Days 1–10",
  startDay: 1,
  endDay: 10,
  icon: "feather",
  gradient: [BrandColors.presence, "#0D8B86"],
  accent: BrandColors.presence,
  tint: getColorWithAlpha(BrandColors.presence, 0.06),
  decoration: "mountain",
};

const EXPRESSION: ModuleVisual = {
  id: 2,
  name: "Expression",
  subtitle: "Days 11–20",
  startDay: 11,
  endDay: 20,
  icon: "mic",
  gradient: [BrandColors.expression, "#6D28D9"],
  accent: BrandColors.expression,
  tint: getColorWithAlpha(BrandColors.expression, 0.06),
  decoration: "wave",
};

const CONNECTION: ModuleVisual = {
  id: 3,
  name: "Connection",
  subtitle: "Days 21–30",
  startDay: 21,
  endDay: 30,
  icon: "users",
  gradient: [BrandColors.connection, "#C2410C"],
  accent: BrandColors.connection,
  tint: getColorWithAlpha(BrandColors.connection, 0.06),
  decoration: "ring",
};

export const MODULES: ModuleVisual[] = [PRESENCE, EXPRESSION, CONNECTION];

export function getModuleVisual(day: number): ModuleVisual {
  if (day <= 10) return PRESENCE;
  if (day <= 20) return EXPRESSION;
  return CONNECTION;
}
