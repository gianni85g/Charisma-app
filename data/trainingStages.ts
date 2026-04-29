import { MODULES } from "@/utils/moduleVisuals";

export interface TrainingStage {
  id: number;
  name: string;
  subtitle: string;
  startDay: number;
  endDay: number;
  icon: string;
  color: string;
}

export const trainingStages: TrainingStage[] = MODULES.map((m) => ({
  id: m.id,
  name: m.name,
  subtitle: m.subtitle,
  startDay: m.startDay,
  endDay: m.endDay,
  icon: m.icon,
  color: m.accent,
}));
