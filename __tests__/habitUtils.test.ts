// Unit tests for calculateDayNumber in logic/habits/habitUtils.ts.
//
// These tests run under TZ=UTC (set by the `npm test` script) and pin "today"
// with fake timers so results are deterministic across machines. Under UTC,
// new Date("YYYY-MM-DD") parses to local midnight, so day math is exact.
//
// NOTE: In timezones BEHIND UTC, new Date("YYYY-MM-DD") parses to the previous
// local day, making calculateDayNumber off-by-one. That bug (ROADMAP.md §2.1)
// is intentionally out of scope here — see the test.todo at the bottom.

import { calculateDayNumber } from "@/logic/habits/habitUtils";

describe("calculateDayNumber (TZ=UTC, today pinned to 2026-06-10)", () => {
  beforeAll(() => {
    jest.useFakeTimers();
  });

  afterAll(() => {
    jest.useRealTimers();
  });

  beforeEach(() => {
    jest.setSystemTime(new Date("2026-06-10T12:00:00Z"));
  });

  it("returns day 1 on the start date itself", () => {
    expect(calculateDayNumber("2026-06-10")).toBe(1);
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
});

// ROADMAP.md §2.1 — cover when the timezone parsing bug is fixed.
test.todo(
  "calculateDayNumber returns day 1 for a habit started today in UTC-negative timezones (ROADMAP §2.1)",
);
