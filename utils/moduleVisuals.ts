import { getColorWithAlpha } from "@/utils/color";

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
  gradient: ["#7C3AED", "#4F46E5"],
  accent: "#7C3AED",
  tint: getColorWithAlpha("#7C3AED", 0.06),
  decoration: "mountain",
};

const EXPRESSION: ModuleVisual = {
  id: 2,
  name: "Expression",
  subtitle: "Days 11–20",
  startDay: 11,
  endDay: 20,
  icon: "mic",
  gradient: ["#3B82F6", "#6366F1"],
  accent: "#4F46E5",
  tint: getColorWithAlpha("#4F46E5", 0.06),
  decoration: "wave",
};

const CONNECTION: ModuleVisual = {
  id: 3,
  name: "Connection",
  subtitle: "Days 21–30",
  startDay: 21,
  endDay: 30,
  icon: "users",
  gradient: ["#10B981", "#14B8A6"],
  accent: "#0D9488",
  tint: getColorWithAlpha("#0D9488", 0.06),
  decoration: "ring",
};

export const MODULES: ModuleVisual[] = [PRESENCE, EXPRESSION, CONNECTION];

export function getModuleVisual(day: number): ModuleVisual {
  if (day <= 10) return PRESENCE;
  if (day <= 20) return EXPRESSION;
  return CONNECTION;
}
