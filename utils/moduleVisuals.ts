import { getColorWithAlpha } from "@/utils/color";
import { BrandColors } from "@/constants/theme";

// Module accents are realigned to the logo arcs (ROADMAP §17): Presence = teal,
// Expression = purple, Connection = orange. `accent`/`tint` are the light-mode
// (exact brand) values; `accentDark` is the lightened variant for legible
// foreground on the navy dark theme. `gradient` stays full-saturation in both
// modes (white text sits on it, so it must stay deep). Pass `isDark` to
// getModuleVisual to receive the theme-correct accent + tint.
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
  accentDark: string;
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
  accentDark: BrandColors.presenceDark,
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
  accentDark: BrandColors.expressionDark,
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
  accentDark: BrandColors.connectionDark,
  tint: getColorWithAlpha(BrandColors.connection, 0.06),
  decoration: "ring",
};

const ALL = [PRESENCE, EXPRESSION, CONNECTION];

export const MODULES: ModuleVisual[] = ALL;

// Returns the module for a day. When isDark, `accent` is swapped to the
// lightened variant and `tint` is recomputed at a higher alpha so accent
// foreground/tints stay legible on navy; `gradient` is left full-saturation.
export function getModuleVisual(day: number, isDark = false): ModuleVisual {
  const base = day <= 10 ? PRESENCE : day <= 20 ? EXPRESSION : CONNECTION;
  if (!isDark) return base;
  return {
    ...base,
    accent: base.accentDark,
    tint: getColorWithAlpha(base.accentDark, 0.16),
  };
}
