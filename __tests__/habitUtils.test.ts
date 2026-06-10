// Unit tests for calculateDayNumber in logic/habits/habitUtils.ts.
//
// "Today" is pinned with fake timers using the LOCAL-time Date constructor, so
// these tests are timezone-agnostic: they must pass under any TZ value.
// `npm run test:timezones` sweeps UTC-12, UTC, US Pacific (DST), and UTC+14.
// (The former off-by-one in UTC-negative zones was ROADMAP §2.1, fixed by
// parsing date strings with utils/date.parseLocalDate.)

import { calculateDayNumber, getTodayString } from "@/logic/habits/habitUtils";

describe("calculateDayNumber (today pinned to local 2026-06-10)", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    // Local noon, June 10 2026 — same calendar date in every timezone.
    jest.setSystemTime(new Date(2026, 5, 10, 12, 0, 0));
  });

  it("returns day 1 on the start date itself", () => {
    expect(calculateDayNumber("2026-06-10")).toBe(1);
  });

  it("returns day 1 for a habit started 'today' in the device timezone (ROADMAP §2.1)", () => {
    expect(calculateDayNumber(getTodayString())).toBe(1);
  });

  it("returns day 2 for a habit started yesterday", () => {
    expect(calculateDayNumber("2026-06-09")).toBe(2);
  });

  it("counts multiple elapsed days inclusively", () => {
    expect(calculateDayNumber("2026-06-01")).toBe(10);
  });

  it("crosses a month boundary correctly (30 days → day 31)", () => {
    // May has 31 days: 2026-05-11 → 2026-06-10 is 30 days elapsed.
    expect(calculateDayNumber("2026-05-11")).toBe(31);
  });

  it("returns 0 for a start date one day in the future", () => {
    expect(calculateDayNumber("2026-06-11")).toBe(0);
  });

  it("spans a spring DST transition without losing a day", () => {
    // In US timezones, DST starts 2026-03-08; one midnight gap in this range
    // is 23h. Math.round keeps the count exact; in non-DST zones this is a
    // plain 5-day span either way.
    jest.setSystemTime(new Date(2026, 2, 10, 12, 0, 0)); // local Mar 10 2026
    expect(calculateDayNumber("2026-03-06")).toBe(5);
  });

  it("spans a fall DST transition without gaining a day", () => {
    // US DST ends 2026-11-01; one midnight gap in this range is 25h.
    jest.setSystemTime(new Date(2026, 10, 3, 12, 0, 0)); // local Nov 3 2026
    expect(calculateDayNumber("2026-10-30")).toBe(5);
  });
});
