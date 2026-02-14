import { HabitDefinition } from "./types";

export const habit_day1: HabitDefinition[] = [
  {
    id: "day1_morning_grounding",
    title: "Do the Morning Grounding",
    description:
      "Sit down and complete the 5-minute breathing exercise: inhale for 4 seconds, exhale for 6 seconds.",
    reflectivePrompt:
      "How did my body and mind feel after the grounding?",
    durationDays: 5,
    day: 1
  },
  {
    id: "day1_presence_reset",
    title: "Use the Presence Reset once today",
    description:
      "Before or during one interaction, pause to reset: either take 3 breaths and say “I am here for this person,” or take one long, silent exhale before speaking.",
    reflectivePrompt:
      "What changed in the interaction after I paused?",
    durationDays: 5,
    day: 1
  },
  {
    id: "day1_physical_anchors",
    title: "Apply Physical Anchors during the day",
    description:
      "Each time you touch a door handle or your phone, relax your shoulders and jaw and take one conscious breath.",
    reflectivePrompt:
      "What physical cue helped me notice my presence today?",
    durationDays: 1,
    day: 1
  }
];
