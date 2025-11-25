export interface HabitOption {
  id: string;
  title: string;
  description: string;
  reflectivePrompt: string;
  durationDays: number;
  day: number;
}

export const day1HabitOptions: HabitOption[] = [
  {
    id: "day1_mindfulness",
    title: "5-minute mindfulness meditation",
    description: "Sit, breathe slowly, and center your attention.",
    reflectivePrompt: "Did I practice mindful breathing today?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_centering",
    title: "60-second centering before conversations",
    description:
      "Pause, take 3 deep breaths, set an intention to be fully present with the person.",
    reflectivePrompt: "Did I center myself before a conversation?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_powerpose",
    title: "2-minute power pose",
    description: "Stand tall, open posture, hold for 2 minutes.",
    reflectivePrompt: "Did I practice a power pose?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_triggers",
    title: "Use 3 presence triggers",
    description:
      "Take one mindful breath during 3 natural moments, such as entering a room, sitting down, or checking your phone.",
    reflectivePrompt: "Did I apply my presence triggers?",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_reflection",
    title: "Daily presence reflection",
    description:
      "Capture short notes about moments where you were truly present.",
    reflectivePrompt: "Did I reflect on where I was present?",
    durationDays: 20,
    day: 1,
  },
];
