// Measurement Phase 0 (ROADMAP §12) — unit tests for the local activation
// funnel. Pure reducers are tested directly; the async wrappers are exercised
// against the in-memory AsyncStorage mock (jest.setup.js).

import {
  emptyMetrics,
  applyEvent,
  applyCounter,
  applyOpen,
  recordEvent,
  recordCounter,
  recordOpen,
  getMetrics,
  clearMetrics,
} from "@/logic/metrics";

describe("metrics — pure reducers", () => {
  test("applyEvent records first occurrence only (idempotent)", () => {
    let s = emptyMetrics();
    s = applyEvent(s, "first_open", "2026-06-13T10:00:00.000Z");
    expect(s.events.first_open).toBe("2026-06-13T10:00:00.000Z");

    const before = s;
    s = applyEvent(s, "first_open", "2026-06-14T10:00:00.000Z");
    expect(s).toBe(before); // unchanged reference -> caller skips the write
    expect(s.events.first_open).toBe("2026-06-13T10:00:00.000Z");
  });

  test("applyCounter increments", () => {
    let s = emptyMetrics();
    s = applyCounter(s, "app_opens");
    s = applyCounter(s, "app_opens");
    s = applyCounter(s, "lessons_completed");
    expect(s.counters.app_opens).toBe(2);
    expect(s.counters.lessons_completed).toBe(1);
  });

  test("applyOpen stamps first_open + firstOpenDate once and bumps app_opens", () => {
    let s = emptyMetrics();
    s = applyOpen(s, "2026-06-13T08:00:00.000Z", "2026-06-13");
    expect(s.events.first_open).toBe("2026-06-13T08:00:00.000Z");
    expect(s.firstOpenDate).toBe("2026-06-13");
    expect(s.lastOpenDate).toBe("2026-06-13");
    expect(s.counters.app_opens).toBe(1);
    expect(s.events.day2_return).toBeUndefined();

    // same-day reopen: counter bumps, first_open unchanged, no day2_return
    s = applyOpen(s, "2026-06-13T20:00:00.000Z", "2026-06-13");
    expect(s.events.first_open).toBe("2026-06-13T08:00:00.000Z");
    expect(s.firstOpenDate).toBe("2026-06-13");
    expect(s.counters.app_opens).toBe(2);
    expect(s.events.day2_return).toBeUndefined();
  });

  test("applyOpen sets day2_return once on a later date", () => {
    let s = emptyMetrics();
    s = applyOpen(s, "2026-06-13T08:00:00.000Z", "2026-06-13");
    s = applyOpen(s, "2026-06-14T09:00:00.000Z", "2026-06-14");
    expect(s.events.day2_return).toBe("2026-06-14T09:00:00.000Z");
    expect(s.lastOpenDate).toBe("2026-06-14");

    const firstReturn = s.events.day2_return;
    s = applyOpen(s, "2026-06-20T09:00:00.000Z", "2026-06-20");
    expect(s.events.day2_return).toBe(firstReturn); // not overwritten
    expect(s.lastOpenDate).toBe("2026-06-20");
  });
});

describe("metrics — async wrappers", () => {
  beforeEach(async () => {
    await clearMetrics();
  });

  test("recordEvent persists and stays idempotent across reads", async () => {
    await recordEvent("onboarding_complete");
    const a = await getMetrics();
    expect(a.events.onboarding_complete).toBeDefined();

    const ts = a.events.onboarding_complete;
    await recordEvent("onboarding_complete");
    const b = await getMetrics();
    expect(b.events.onboarding_complete).toBe(ts);
  });

  test("recordCounter accumulates across calls", async () => {
    await recordCounter("lessons_completed");
    await recordCounter("lessons_completed");
    await recordCounter("lessons_completed");
    const m = await getMetrics();
    expect(m.counters.lessons_completed).toBe(3);
  });

  test("recordOpen sets first_open + app_opens", async () => {
    await recordOpen();
    const m = await getMetrics();
    expect(m.events.first_open).toBeDefined();
    expect(m.counters.app_opens).toBe(1);
    expect(m.firstOpenDate).not.toBeNull();
  });

  test("serialized writes do not lose updates under concurrency", async () => {
    await Promise.all([
      recordCounter("app_opens"),
      recordCounter("app_opens"),
      recordCounter("app_opens"),
    ]);
    const m = await getMetrics();
    expect(m.counters.app_opens).toBe(3);
  });

  test("clearMetrics wipes everything", async () => {
    await recordCounter("app_opens");
    await recordEvent("first_open");
    await clearMetrics();
    const m = await getMetrics();
    expect(m).toEqual(emptyMetrics());
  });
});
