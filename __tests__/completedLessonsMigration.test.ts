import { reconcileCompletedLessons } from "@/logic/completedLessonsMigration";

describe("reconcileCompletedLessons (§5.2 boot migration)", () => {
  it("is a no-op when the legacy record is a subset", () => {
    const r = reconcileCompletedLessons([1, 2, 3], [1, 2], 3);
    expect(r.changed).toBe(false);
    expect(r.completedDays).toEqual([1, 2, 3]);
    expect(r.currentDay).toBe(3);
  });

  it("is a no-op for a fresh install (both empty)", () => {
    const r = reconcileCompletedLessons([], [], 1);
    expect(r.changed).toBe(false);
    expect(r.completedDays).toEqual([]);
    expect(r.currentDay).toBe(1);
  });

  it("adds legacy-only days and sorts the union", () => {
    const r = reconcileCompletedLessons([1, 3], [2, 4], 3);
    expect(r.changed).toBe(true);
    expect(r.completedDays).toEqual([1, 2, 3, 4]);
    expect(r.currentDay).toBe(4);
  });

  it("never removes days already in completedDays", () => {
    const r = reconcileCompletedLessons([1, 2, 3], [], 3);
    expect(r.completedDays).toEqual([1, 2, 3]);
    expect(r.changed).toBe(false);
  });

  it("bumps currentDay to the highest completed day", () => {
    const r = reconcileCompletedLessons([1], [5], 1);
    expect(r.currentDay).toBe(5);
  });

  it("does not lower a currentDay that is already ahead", () => {
    const r = reconcileCompletedLessons([1, 2], [1], 7);
    expect(r.currentDay).toBe(7);
    expect(r.changed).toBe(false);
  });

  it("filters invalid legacy entries (non-numbers, out of range)", () => {
    const r = reconcileCompletedLessons(
      [1],
      ["2", null, 0, 31, 2.5, 3, undefined],
      1,
    );
    expect(r.completedDays).toEqual([1, 3]);
    expect(r.currentDay).toBe(3);
    expect(r.changed).toBe(true);
  });

  it("dedupes overlapping records", () => {
    const r = reconcileCompletedLessons([1, 2], [2, 2, 3], 2);
    expect(r.completedDays).toEqual([1, 2, 3]);
  });

  it("is idempotent — re-running on its own output changes nothing", () => {
    const first = reconcileCompletedLessons([1, 3], [2, 4], 3);
    const second = reconcileCompletedLessons(
      first.completedDays,
      [2, 4],
      first.currentDay,
    );
    expect(second.changed).toBe(false);
    expect(second.completedDays).toEqual(first.completedDays);
    expect(second.currentDay).toBe(first.currentDay);
  });
});
