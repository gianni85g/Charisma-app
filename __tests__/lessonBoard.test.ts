// Unit tests for the Stage Board persistence + derivations (§15 Phase 1) — runs
// against the official AsyncStorage in-memory mock configured in jest.setup.js.

import AsyncStorage from "@react-native-async-storage/async-storage";
import {
  EMPTY_BOARD,
  boardKey,
  loadBoard,
  saveBoard,
  clearAllLessonBoardKeys,
  isLearnDone,
  isCoreDone,
  isReadyToClaim,
  boardDoneCount,
} from "@/logic/lessonBoard";

describe("lessonBoard persistence", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("returns EMPTY_BOARD when nothing is stored", async () => {
    expect(await loadBoard(3)).toEqual(EMPTY_BOARD);
  });

  it("round-trips a saved board incl. before/after ratings", async () => {
    const s = {
      ...EMPTY_BOARD,
      cardsDone: true,
      quizDone: true,
      quizScore: 5,
      quizTotal: 6,
      watched: true,
      beforeRating: 2,
      afterRating: 4,
    };
    await saveBoard(3, s);
    expect(await loadBoard(3)).toEqual(s);
  });

  it("merges missing fields (incl. ratings) onto an older partial", async () => {
    await AsyncStorage.setItem(boardKey(7), JSON.stringify({ cardsDone: true }));
    expect(await loadBoard(7)).toEqual({
      ...EMPTY_BOARD,
      cardsDone: true,
      beforeRating: null,
      afterRating: null,
    });
  });

  it("falls back to EMPTY_BOARD on malformed json", async () => {
    await AsyncStorage.setItem(boardKey(9), "{not json");
    expect(await loadBoard(9)).toEqual(EMPTY_BOARD);
  });
});

describe("clearAllLessonBoardKeys", () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
  });

  it("removes only day{N}-board keys", async () => {
    await AsyncStorage.setItem("day1-board", "{}");
    await AsyncStorage.setItem("day30-board", "{}");
    await AsyncStorage.setItem("day1-steps", "[1]");
    await AsyncStorage.setItem("charisma30_userProgress", "{}");

    await clearAllLessonBoardKeys();

    expect(await AsyncStorage.getItem("day1-board")).toBeNull();
    expect(await AsyncStorage.getItem("day30-board")).toBeNull();
    expect(await AsyncStorage.getItem("day1-steps")).toBe("[1]");
    expect(await AsyncStorage.getItem("charisma30_userProgress")).toBe("{}");
  });

  it("is a no-op when no board keys exist", async () => {
    await AsyncStorage.setItem("charisma30_userProgress", "{}");
    await expect(clearAllLessonBoardKeys()).resolves.toBeUndefined();
    expect(await AsyncStorage.getItem("charisma30_userProgress")).toBe("{}");
  });
});

describe("board derivations", () => {
  it("isLearnDone requires every step", () => {
    expect(isLearnDone([1, 2, 3], 4)).toBe(false);
    expect(isLearnDone([1, 2, 3, 4], 4)).toBe(true);
    expect(isLearnDone([], 0)).toBe(false);
  });

  it("isCoreDone needs learn + cards + quiz + watch (not unlock)", () => {
    const ready = { ...EMPTY_BOARD, cardsDone: true, quizDone: true, watched: true };
    expect(isCoreDone(true, ready)).toBe(true);
    expect(isCoreDone(false, ready)).toBe(false);
    expect(isCoreDone(true, { ...ready, watched: false })).toBe(false);
    // unlock/reward does not affect core completion
    expect(isCoreDone(true, { ...ready, rewardClaimed: true })).toBe(true);
  });

  it("isReadyToClaim also requires the after-rating", () => {
    const core = { ...EMPTY_BOARD, cardsDone: true, quizDone: true, watched: true };
    // core done but no after-rating yet → not claimable
    expect(isReadyToClaim(true, core)).toBe(false);
    expect(isReadyToClaim(true, { ...core, afterRating: 4 })).toBe(true);
    // after-rating set but a module missing → still not claimable
    expect(isReadyToClaim(true, { ...EMPTY_BOARD, afterRating: 4 })).toBe(false);
  });

  it("boardDoneCount counts all five modules including unlock", () => {
    expect(boardDoneCount(false, EMPTY_BOARD)).toBe(0);
    expect(
      boardDoneCount(true, { ...EMPTY_BOARD, cardsDone: true, quizDone: true }),
    ).toBe(3);
    const full = {
      ...EMPTY_BOARD,
      cardsDone: true,
      quizDone: true,
      watched: true,
      rewardClaimed: true,
    };
    expect(boardDoneCount(true, full)).toBe(5);
  });
});
