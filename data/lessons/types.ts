import { ImageSourcePropType } from "react-native";

export interface VideoInfo {
  url: string;
  label?: string;
}

export interface ContentBlock {
  type: "paragraph" | "bullets" | "numbered" | "illustration";
  title?: string;
  text?: string;
  items?: string[];
  image?: ImageSourcePropType;
  caption?: string;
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
  estimatedDurationMinutes: number; // 👈 AGGIUNTA
  content: string;
  exercise?: string;
  exercises?: string[];
  videos?: VideoInfo[];
  steps?: Step[];
  flashcards?: Flashcard[];
  quiz?: QuizQuestion[];
  habits?: Habit[];
}
