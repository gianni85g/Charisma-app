// Unit tests for utils/date.ts — the shared local-timezone date helpers
// introduced for ROADMAP §2.1. Timezone-agnostic: must pass under any TZ.

import { parseLocalDate, formatLocalDate } from "@/utils/date";

describe("parseLocalDate", () => {
  it("parses YYYY-MM-DD as local midnight (not UTC)", () => {
    const d = parseLocalDate("2026-06-10");
    expect(d.getFullYear()).toBe(2026);
    expect(d.getMonth()).toBe(5); // June (0-indexed)
    expect(d.getDate()).toBe(10);
    expect(d.getHours()).toBe(0);
    expect(d.getMinutes()).toBe(0);
  });

  it("agrees with the local-time Date constructor in every timezone", () => {
    // This is the §2.1 regression guard: new Date("2026-06-10") would be UTC
    // midnight and differ from this in any non-UTC zone.
    expect(parseLocalDate("2026-06-10").getTime()).toBe(
      new Date(2026, 5, 10).getTime(),
    );
  });
});

describe("formatLocalDate", () => {
  it("formats with zero-padding", () => {
    expect(formatLocalDate(new Date(2026, 0, 5))).toBe("2026-01-05");
    expect(formatLocalDate(new Date(2026, 11, 25))).toBe("2026-12-25");
  });

  it("round-trips with parseLocalDate", () => {
    expect(formatLocalDate(parseLocalDate("2026-06-10"))).toBe("2026-06-10");
    expect(formatLocalDate(parseLocalDate("2024-02-29"))).toBe("2024-02-29"); // leap day
  });
});
