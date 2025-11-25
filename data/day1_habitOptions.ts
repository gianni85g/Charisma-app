export interface HabitOption {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  day: number;
}

export const day1HabitOptions: HabitOption[] = [
  {
    id: "day1_mindfulness",
    title: "5-minute mindfulness meditation",
    description: "Center your mind and begin the day with presence.",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_centering",
    title: "60-second centering before conversations",
    description: "Pause, breathe, and set an intention to be present.",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_powerpose",
    title: "2-minute power pose",
    description: "Boost confidence through strong, open posture.",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_triggers",
    title: "Use 3 presence triggers",
    description: "Choose cues that bring you back to presence.",
    durationDays: 20,
    day: 1,
  },
  {
    id: "day1_reflection",
    title: "Daily presence reflection",
    description: "Write down 3 interactions where you were fully present.",
    durationDays: 20,
    day: 1,
  },
];
