// /data/trainingStages.ts

export interface TrainingStage {
  id: number;
  name: string;
  subtitle: string;
  startDay: number;
  endDay: number;
  icon: string;       // "star" | "lock" | "check"
}

export const trainingStages: TrainingStage[] = [
  {
    id: 1,
    name: "Presence",
    subtitle: "Days 1–10",
    startDay: 1,
    endDay: 10,
    icon: "star"
  },
  {
    id: 2,
    name: "Expression",
    subtitle: "Days 11–20",
    startDay: 11,
    endDay: 20,
    icon: "star"
  },
  {
    id: 3,
    name: "Connection",
    subtitle: "Days 21–30",
    startDay: 21,
    endDay: 30,
    icon: "star"
  }
];
