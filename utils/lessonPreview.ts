import AsyncStorage from "@react-native-async-storage/async-storage";
import { Lesson } from "@/data/lessons/types";

const MAX_PREVIEW_LENGTH = 120;

function firstSentence(text: string, maxLength: number = MAX_PREVIEW_LENGTH): string {
  const paragraph = text.split(/\n\n/)[0] || text;
  const cleaned = paragraph.replace(/\n+/g, " ").trim();
  const match = cleaned.match(/^[^.!?]+[.!?]/);
  const result = match ? match[0].trim() : cleaned;
  if (result.length > maxLength) {
    return result.slice(0, maxLength).trimEnd() + "...";
  }
  return result;
}

function truncate(text: string, maxLength: number = MAX_PREVIEW_LENGTH): string {
  const cleaned = text.replace(/\n+/g, " ").trim();
  if (!cleaned) return "";
  if (cleaned.length > maxLength) {
    return cleaned.slice(0, maxLength).trimEnd() + "...";
  }
  return cleaned;
}

export function getPreviewSentence(lesson: Lesson): string {
  if (
    lesson.introBlocks &&
    lesson.introBlocks.length > 0 &&
    lesson.introBlocks[0].text
  ) {
    const sentence = firstSentence(lesson.introBlocks[0].text);
    if (sentence) return sentence;
  }
  return truncate(lesson.description || "");
}

export function getMotivationalPreview(lesson: Lesson): string {
  if (lesson.identityFrame) {
    return truncate(lesson.identityFrame, 150);
  }
  return getPreviewSentence(lesson);
}

export function getTeaserSentence(lesson: Lesson): string {
  if (
    lesson.introBlocks &&
    lesson.introBlocks.length > 0 &&
    lesson.introBlocks[0].text
  ) {
    const sentence = firstSentence(lesson.introBlocks[0].text, 120);
    if (sentence) return sentence;
  }
  return truncate(lesson.description || "", 120);
}

export function getReinforcingSentence(lesson: Lesson): string {
  if (lesson.identityShift) {
    const sentence = firstSentence(lesson.identityShift);
    if (sentence) return sentence;
  }
  return truncate(lesson.description || "");
}

export async function getStepProgress(
  day: number,
  totalSteps: number
): Promise<{ completed: number; total: number }> {
  try {
    const stored = await AsyncStorage.getItem(`day${day}-steps`);
    const completed: number[] = stored ? JSON.parse(stored) : [];
    return { completed: completed.length, total: totalSteps };
  } catch {
    return { completed: 0, total: totalSteps };
  }
}
