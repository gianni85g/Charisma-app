import { HabitDefinition } from "./types";

export const habit_day1: HabitDefinition[] = [
  {
    id: "day1_morning_grounding",
    title: "Do the Morning Grounding",
    description:
      "5-minute breathing: inhale 4s, exhale 6s.",
    reflectivePrompt:
      "How did my body and mind feel after the grounding?",
    durationDays: 5,
    day: 1
  },
  {
    id: "day1_presence_reset",
    title: "Use the Presence Reset once today",
    description:
      "In one interaction, pause & take 3 breaths or one slow exhale before speaking.",
    reflectivePrompt:
      "What changed in the interaction after I paused?",
    durationDays: 5,
    day: 1
  },
  {
    id: "day1_physical_anchors",
    title: "Apply Physical Anchors during the day",
    description:
      "When you touch a door/phone, relax your shoulders and take one breath.",
    reflectivePrompt:
      "What physical cue helped me notice my presence today?",
    durationDays: 1,
    day: 1
  }
];
