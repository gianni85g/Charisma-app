import AsyncStorage from "@react-native-async-storage/async-storage";

// §15 Phase 1 — Stage Board per-day progress.
//
// Lesson STEP completion stays under `day{N}-steps` (see logic/lessonSteps.ts and
// LessonScreen). Everything else the board tracks lives here under `day{N}-board`.
// Kept as a pure module (no React) so it can be unit-tested like the other logic.

export interface LessonBoardState {
  cardsDone: boolean;
  quizDone: boolean;
  quizScore: number | null;
  quizTotal: number | null;
  watched: boolean;
  rewardClaimed: boolean;
  // 1–5 self-rating before the lesson and after it — the before/after "proof
  // it worked". Persisted in the same day{N}-board record.
  beforeRating: number | null;
  afterRating: number | null;
}

export const EMPTY_BOARD: LessonBoardState = {
  cardsDone: false,
  quizDone: false,
  quizScore: null,
  quizTotal: null,
  watched: false,
  rewardClaimed: false,
  beforeRating: null,
  afterRating: null,
};

export const boardKey = (day: number) => `day${day}-board`;

const BOARD_KEY_PATTERN = /^day\d+-board$/;

export async function loadBoard(day: number): Promise<LessonBoardState> {
  try {
    const raw = await AsyncStorage.getItem(boardKey(day));
    if (!raw) return { ...EMPTY_BOARD };
    const parsed = JSON.parse(raw);
    // Merge onto defaults so older/partial records gain new fields safely.
    return { ...EMPTY_BOARD, ...parsed };
  } catch {
    return { ...EMPTY_BOARD };
  }
}

export async function saveBoard(
  day: number,
  state: LessonBoardState,
): Promise<void> {
  await AsyncStorage.setItem(boardKey(day), JSON.stringify(state));
}

// Mirrors clearAllLessonStepKeys — keys are written lazily per lesson, so a full
// reset discovers them via getAllKeys rather than enumerating 1..30.
export async function clearAllLessonBoardKeys(): Promise<void> {
  const keys = await AsyncStorage.getAllKeys();
  const boardKeys = keys.filter((k) => BOARD_KEY_PATTERN.test(k));
  if (boardKeys.length > 0) {
    await AsyncStorage.multiRemove(boardKeys);
  }
}

// ---------------------------------------------------------------------------
// Pure derivations (unit-tested)
// ---------------------------------------------------------------------------

export type ModuleKey = "learn" | "cards" | "quiz" | "watch" | "unlock";

export function isLearnDone(
  completedStepIds: number[],
  totalSteps: number,
): boolean {
  return totalSteps > 0 && completedStepIds.length >= totalSteps;
}

// The four required modules (Learn + Flashcards + Quiz + Video) gate the reward.
// Watch is required via "Mark watched"; quiz needs completion, not a passing score.
export function isCoreDone(
  learnDone: boolean,
  board: LessonBoardState,
): boolean {
  return learnDone && board.cardsDone && board.quizDone && board.watched;
}

// The reward becomes "Ready" once the four modules are done, but claiming also
// requires the after-rating (the before/after self-rating is the proof it worked).
export function isReadyToClaim(
  learnDone: boolean,
  board: LessonBoardState,
): boolean {
  return isCoreDone(learnDone, board) && board.afterRating != null;
}

export function moduleDoneMap(
  learnDone: boolean,
  board: LessonBoardState,
): Record<ModuleKey, boolean> {
  return {
    learn: learnDone,
    cards: board.cardsDone,
    quiz: board.quizDone,
    watch: board.watched,
    unlock: board.rewardClaimed,
  };
}

export function boardDoneCount(
  learnDone: boolean,
  board: LessonBoardState,
): number {
  const m = moduleDoneMap(learnDone, board);
  return [m.learn, m.cards, m.quiz, m.watch, m.unlock].filter(Boolean).length;
}
