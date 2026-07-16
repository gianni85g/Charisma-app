import { createContext, useContext } from "react";
import { useCurrentAccent } from "@/hooks/useCurrentAccent";

/*
  Lesson-scoped module accent.

  `useCurrentAccent()` resolves to the module color of the user's CURRENT
  progress day. That is wrong inside a lesson whose module differs from
  `currentDay` — e.g. Author-Mode browsing, or reviewing a completed lesson
  from an earlier module — which made the step badges / callouts / chips /
  buttons show the wrong module color while the lesson shell showed the right
  one.

  `LessonJourney` provides the viewed lesson's accent here; any component
  rendered inside it (ContentSection, WhyThisWorks, MultipleChoiceQuiz,
  FlashcardViewer, Button, …) reads it via `useLessonAccent()` and falls back to
  the global accent when there is no provider (outside a lesson). Drop-in
  replacement for `useCurrentAccent()` — same signature.
*/
const LessonAccentContext = createContext<string | null>(null);

export const LessonAccentProvider = LessonAccentContext.Provider;

export function useLessonAccent(): string {
  const override = useContext(LessonAccentContext);
  const fallback = useCurrentAccent();
  return override ?? fallback;
}
