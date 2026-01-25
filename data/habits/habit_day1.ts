import { HabitDefinition } from "./types";

export const habit_day1: HabitDefinition[] = [
  {
    id: "day1_presence_check",
    title: "Daily presence check",
    description: "Once a day, pause to notice your breath, body, and attention.",
    reflectivePrompt: "What did being present feel like in my body today?",
    durationDays: 5,
    day: 1
  },
  {
    id: "day1_centering_breath",
    title: "One centering breath",
    description: "Take one slow breath before an interaction or task.",
    reflectivePrompt: "What did I notice after taking one conscious breath?",
    durationDays: 3,
    day: 1
  },
  {
    id: "day1_power_pose",
    title: "Power pose practice",
    description: "Hold an open, expansive posture for two minutes and notice how your body feels.",
    reflectivePrompt: "What changed in my body or attention during the power pose?",
    durationDays: 3,
    day: 1
  }
];
