import { HabitDefinition } from "./types";

export const habit_day1: HabitDefinition[] = [
  {
    id: "day1_morning_calm_reset",
    title: "5-Minute Morning Breath",
    description: "Inhale 4s, exhale 6s before starting your day.",
    reflectivePrompt: "Did your body feel calmer after the reset?",
    durationDays: 5,
    day: 1
  },
  {
    id: "day1_intentional_entry",
    title: "3 Breaths Before Speaking",
    description: "Before one conversation, pause and breathe.",
    reflectivePrompt: "Did entering calmly change the interaction?",
    durationDays: 1,
    day: 1
  }
];
