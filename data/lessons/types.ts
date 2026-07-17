import { ImageSourcePropType } from "react-native";

export interface VideoInfo {
  url: string;
  label?: string;
}

export interface ContentBlock {
  type: "paragraph" | "bullets" | "numbered" | "illustration" | "callout";
  title?: string;
  text?: string;
  items?: string[];
  image?: ImageSourcePropType;
  caption?: string;
  variant?: "check" | "win" | "insight" | "example";
}

export interface Step {
  id: number;
  title: string;
  description: string;
  content: string;
  structuredContent?: ContentBlock[];
  videos?: VideoInfo[];
}

export interface Flashcard {
  id: number;
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctAnswer: number;
}

export interface Habit {
  id: string;
  title: string;
  description: string;
  reflectivePrompt: string;
  durationDays: number;
  day: number;
}

export interface Lesson {
  id: number;
  day: number;
  title: string;
  description: string;
  estimatedDurationMinutes: number;
  content: string;
  exercise?: string;
  exercises?: string[];
  videos?: VideoInfo[];
  steps?: Step[];
  flashcards?: Flashcard[];
  quiz?: QuizQuestion[];
  habits?: Habit[];
  skillName?: string;
  identityFrame?: string;
  introBlocks?: ContentBlock[];
  identityShift?: string;
  reflectionPrompts?: string[];
}
