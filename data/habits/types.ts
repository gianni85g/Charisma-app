
export type PracticeCategory =
  | "Calm"
  | "Body"
  | "Voice"
  | "Listening"
  | "Clarity"
  | "Connection"
  | "Practice";

export interface HabitDefinition {
  id: string;
  title: string;
  description: string;
  durationDays: number;
  day: number;
  reflectivePrompt?: string;
  points?: number;
  category?: PracticeCategory;
}

/**
 * What is persisted in AsyncStorage for lesson-backed habits.
 * Content fields (title, description, durationDays) are intentionally
 * omitted — they are always sourced from the current static definition
 * at load time, so updates to content files are reflected automatically.
 *
 * Manual habits (id starts with "manual_") are stored as full objects
 * since they have no static definition to merge against.
 */
export interface StoredHabitState {
  id: string;
  day: number;
  startDate: string;
  completedDays: string[];
  lastRewardedDate?: string | null;
}

/**
 * Runtime type used everywhere in the app (screens, context).
 * Produced by merging StoredHabitState with the current HabitDefinition.
 */
export interface ActiveHabit {
  id: string;
  title: string;
  description: string;
  day: number;
  durationDays: number;
  startDate: string;
  completedDays: string[];
  lastRewardedDate?: string | null;
  points?: number;
  category?: PracticeCategory;

  // Derived in UI — NOT stored
  completedToday?: boolean;
}
