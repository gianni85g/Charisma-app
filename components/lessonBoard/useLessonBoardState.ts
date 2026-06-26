import { useEffect, useState } from "react";
import {
  EMPTY_BOARD,
  LessonBoardState,
  loadBoard,
  saveBoard,
} from "@/logic/lessonBoard";

// Owns the `day{N}-board` record for one lesson. Mirrors the race-safe step
// persistence in LessonScreen: gate writes on the load completing for the
// current day, and never derive the saved value inside a setState updater
// (see __tests__/stepPersistence.test.ts for why).
export function useLessonBoardState(day: number) {
  const [board, setBoard] = useState<LessonBoardState>(EMPTY_BOARD);
  const [loadedDay, setLoadedDay] = useState<number | null>(null);

  useEffect(() => {
    let active = true;
    setLoadedDay(null);
    loadBoard(day).then((b) => {
      if (!active) return;
      setBoard(b);
      setLoadedDay(day);
    });
    return () => {
      active = false;
    };
  }, [day]);

  useEffect(() => {
    if (loadedDay !== day) return;
    saveBoard(day, board).catch((e) =>
      console.log("Error saving lesson board:", e),
    );
  }, [board, loadedDay, day]);

  const update = (patch: Partial<LessonBoardState>) =>
    setBoard((prev) => ({ ...prev, ...patch }));

  return { board, update, boardLoaded: loadedDay === day };
}
