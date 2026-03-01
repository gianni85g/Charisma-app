// /data/trainingStages.ts

export interface TrainingStage {
  id: number;
  name: string;
  subtitle: string;
  startDay: number;
  endDay: number;
  icon: string;
  color: string;
}

export const trainingStages: TrainingStage[] = [
  {
    id: 1,
    name: "Presence",
    subtitle: "Days 1–10",
    startDay: 1,
    endDay: 10,
    icon: "star",
    color: "#10B981",
  },
  {
    id: 2,
    name: "Expression",
    subtitle: "Days 11–20",
    startDay: 11,
    endDay: 20,
    icon: "star",
    color: "#6366F1",
  },
  {
    id: 3,
    name: "Connection",
    subtitle: "Days 21–30",
    startDay: 21,
    endDay: 30,
    icon: "star",
    color: "#6482B9",
  },
];

export function getStageForDay(day: number): TrainingStage {
  return (
    trainingStages.find((s) => day >= s.startDay && day <= s.endDay) ??
    trainingStages[0]
  );
}
