export interface Habit {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  startDay: number;
  exercise: string;
}

export const HABITS: Habit[] = [
  {
    id: "habit_1",
    title: "Mindfulness Meditation",
    description: "Start your day grounded with a 5-minute breathing meditation.",
    durationDays: 20,
    startDay: 1,
    exercise: "Find a quiet spot and sit comfortably. Close your eyes and focus on your breath for 5 minutes. Inhale slowly for 4 seconds, exhale for 6 seconds.",
  },
  {
    id: "habit_2",
    title: "Centering Breath",
    description: "Reset your focus with 60 seconds of intentional breathing before conversations.",
    durationDays: 20,
    startDay: 1,
    exercise: "Pause for 1 minute before entering a conversation. Take 3 slow, deep breaths. Set intention: 'I am fully present with this person.'",
  },
  {
    id: "habit_3",
    title: "Power Pose",
    description: "Boost your confidence instantly with a 2-minute power posture.",
    durationDays: 20,
    startDay: 1,
    exercise: "Stand tall with feet shoulder-width apart. Choose Superhero pose (hands on hips) or Victory pose (arms raised in V). Hold for 2 minutes while breathing deeply.",
  },
  {
    id: "habit_4",
    title: "Presence Triggers",
    description: "Set 3 daily cues that remind you to return to the present moment.",
    durationDays: 20,
    startDay: 1,
    exercise: "Choose 3 daily cues (opening a door, sitting at desk, checking phone). Each time: take one slow breath, relax shoulders, reconnect with surroundings.",
  },
  {
    id: "habit_5",
    title: "Evening Reflection",
    description: "Review your day and note 3 moments where you felt fully present.",
    durationDays: 20,
    startDay: 1,
    exercise: "Write down 3 interactions where you were fully present. Note what worked well. Identify where you got distracted and why.",
  },
];
