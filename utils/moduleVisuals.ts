import { getColorWithAlpha } from "@/utils/color";

export type ModuleDecorationKind = "mountain" | "wave" | "ring";

export interface ModuleVisual {
  name: "Presence" | "Expression" | "Connection";
  gradient: [string, string];
  accent: string;
  tint: string;
  decoration: ModuleDecorationKind;
}

const PRESENCE: ModuleVisual = {
  name: "Presence",
  gradient: ["#7C3AED", "#4F46E5"],
  accent: "#7C3AED",
  tint: getColorWithAlpha("#7C3AED", 0.06),
  decoration: "mountain",
};

const EXPRESSION: ModuleVisual = {
  name: "Expression",
  gradient: ["#3B82F6", "#6366F1"],
  accent: "#4F46E5",
  tint: getColorWithAlpha("#4F46E5", 0.06),
  decoration: "wave",
};

const CONNECTION: ModuleVisual = {
  name: "Connection",
  gradient: ["#10B981", "#14B8A6"],
  accent: "#0D9488",
  tint: getColorWithAlpha("#0D9488", 0.06),
  decoration: "ring",
};

export function getModuleVisual(day: number): ModuleVisual {
  if (day <= 10) return PRESENCE;
  if (day <= 20) return EXPRESSION;
  return CONNECTION;
}
