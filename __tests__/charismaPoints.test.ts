// Unit tests for the PURE, synchronous functions in logic/charismaPoints.ts.
// AsyncStorage-backed functions (getTotalCharismaScore, addLessonPoints,
// evaluateDailyTasks*, etc.) are intentionally NOT tested here — see ROADMAP.md.
//
// Level thresholds under test: [0, 80, 160, 260, 400] → levels 1..5.

import {
  calculateCharismaLevel,
  getCharismaTitle,
  getPointsForNextLevel,
  getNextLevelThreshold,
  getCurrentLevelThreshold,
  getCompletedLessonsFromPoints,
  CHARISMA_LEVEL_TITLES,
  TOTAL_LESSONS,
  POINTS_PER_LESSON,
  MAX_LESSON_POINTS,
} from "@/logic/charismaPoints";

describe("calculateCharismaLevel", () => {
  it("maps scores to the correct level at and around each threshold", () => {
    expect(calculateCharismaLevel(0)).toBe(1);
    expect(calculateCharismaLevel(79)).toBe(1);
    expect(calculateCharismaLevel(80)).toBe(2);
    expect(calculateCharismaLevel(159)).toBe(2);
    expect(calculateCharismaLevel(160)).toBe(3);
    expect(calculateCharismaLevel(259)).toBe(3);
    expect(calculateCharismaLevel(260)).toBe(4);
    expect(calculateCharismaLevel(399)).toBe(4);
    expect(calculateCharismaLevel(400)).toBe(5);
  });

  it("caps at level 5 for very high scores", () => {
    expect(calculateCharismaLevel(1000)).toBe(5);
  });

  it("treats negative scores as level 1 (defensive)", () => {
    expect(calculateCharismaLevel(-50)).toBe(1);
  });
});

describe("getCharismaTitle", () => {
  it("returns the title for each level", () => {
    expect(getCharismaTitle(1)).toBe("Grounded");
    expect(getCharismaTitle(2)).toBe("Aware");
    expect(getCharismaTitle(3)).toBe("Expressive");
    expect(getCharismaTitle(4)).toBe("Magnetic");
    expect(getCharismaTitle(5)).toBe("Charismatic");
  });

  it("clamps out-of-range levels into [1, 5]", () => {
    expect(getCharismaTitle(0)).toBe(CHARISMA_LEVEL_TITLES[1]);
    expect(getCharismaTitle(-3)).toBe(CHARISMA_LEVEL_TITLES[1]);
    expect(getCharismaTitle(6)).toBe(CHARISMA_LEVEL_TITLES[5]);
    expect(getCharismaTitle(99)).toBe(CHARISMA_LEVEL_TITLES[5]);
  });
});

describe("getPointsForNextLevel", () => {
  it("returns points remaining to reach the next threshold", () => {
    expect(getPointsForNextLevel(0)).toBe(80); // level 1 → 80
    expect(getPointsForNextLevel(80)).toBe(80); // level 2 → 160
    expect(getPointsForNextLevel(200)).toBe(60); // level 3 → 260
    expect(getPointsForNextLevel(260)).toBe(140); // level 4 → 400
  });

  it("returns 0 once at max level", () => {
    expect(getPointsForNextLevel(400)).toBe(0);
    expect(getPointsForNextLevel(500)).toBe(0);
  });
});

describe("getNextLevelThreshold", () => {
  it("returns the threshold of the next level", () => {
    expect(getNextLevelThreshold(0)).toBe(80);
    expect(getNextLevelThreshold(200)).toBe(260);
  });

  it("returns the top threshold at max level", () => {
    expect(getNextLevelThreshold(400)).toBe(400);
    expect(getNextLevelThreshold(999)).toBe(400);
  });
});

describe("getCurrentLevelThreshold", () => {
  it("returns the threshold the current level started at", () => {
    expect(getCurrentLevelThreshold(0)).toBe(0); // level 1
    expect(getCurrentLevelThreshold(80)).toBe(80); // level 2
    expect(getCurrentLevelThreshold(200)).toBe(160); // level 3
    expect(getCurrentLevelThreshold(400)).toBe(400); // level 5
  });
});

describe("getCompletedLessonsFromPoints", () => {
  it("derives completed lesson count from lesson points", () => {
    expect(getCompletedLessonsFromPoints(0)).toBe(0);
    expect(getCompletedLessonsFromPoints(10)).toBe(1);
    expect(getCompletedLessonsFromPoints(95)).toBe(9); // floor
    expect(getCompletedLessonsFromPoints(300)).toBe(30);
  });
});

describe("scoring constants", () => {
  it("match the documented 30-lesson / 10-point model", () => {
    expect(TOTAL_LESSONS).toBe(30);
    expect(POINTS_PER_LESSON).toBe(10);
    expect(MAX_LESSON_POINTS).toBe(300);
  });
});
