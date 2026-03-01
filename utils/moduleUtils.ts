import { trainingStages } from "@/data/trainingStages";

export interface ModuleInfo {
  name: string;
  color: string;
  startDay: number;
  endDay: number;
}

const DEFAULT_MODULE: ModuleInfo = {
  name: trainingStages[0].name,
  color: trainingStages[0].color,
  startDay: trainingStages[0].startDay,
  endDay: trainingStages[0].endDay,
};

export function getModuleForDay(day: number): ModuleInfo {
  const stage = trainingStages.find(
    (s) => day >= s.startDay && day <= s.endDay
  );
  if (!stage) return DEFAULT_MODULE;
  return {
    name: stage.name,
    color: stage.color,
    startDay: stage.startDay,
    endDay: stage.endDay,
  };
}

export function getModuleProgress(
  day: number,
  completedDays: number[]
): { completed: number; total: number } {
  const mod = getModuleForDay(day);
  let completed = 0;
  for (let d = mod.startDay; d <= mod.endDay; d++) {
    if (completedDays.includes(d)) completed++;
  }
  return { completed, total: mod.endDay - mod.startDay + 1 };
}

export function darkenColor(hex: string, amount: number = 0.2): string {
  const h = hex.replace("#", "");
  const r = Math.max(0, Math.round(parseInt(h.substring(0, 2), 16) * (1 - amount)));
  const g = Math.max(0, Math.round(parseInt(h.substring(2, 4), 16) * (1 - amount)));
  const b = Math.max(0, Math.round(parseInt(h.substring(4, 6), 16) * (1 - amount)));
  return `#${r.toString(16).padStart(2, "0")}${g.toString(16).padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}
