// One-time reconcile for ROADMAP §5.2: userProgress.completedDays becomes the
// single source of truth for lesson completion. Older builds kept a parallel
// record under "charisma30_completedLessons" (the award guard in
// charismaPoints), which could diverge from completedDays after a crash
// between the two writes. This merges the legacy record into completedDays.
//
// Pure on purpose: AppContext reads storage, this decides, AppContext writes.

import { TOTAL_LESSONS } from "@/logic/charismaPoints";

export interface ReconcileResult {
  /** Union of both records, deduped and sorted ascending. */
  completedDays: number[];
  /** Bumped to the highest completed day (mirrors completeDay semantics). */
  currentDay: number;
  /** True when the merge added days or moved currentDay — caller persists. */
  changed: boolean;
}

const isValidDay = (d: unknown): d is number =>
  typeof d === "number" && Number.isInteger(d) && d >= 1 && d <= TOTAL_LESSONS;

export function reconcileCompletedLessons(
  completedDays: number[],
  legacyCompletedLessons: unknown[],
  currentDay: number,
): ReconcileResult {
  const merged = new Set(completedDays.filter(isValidDay));
  for (const day of legacyCompletedLessons) {
    if (isValidDay(day)) merged.add(day);
  }

  const days = [...merged].sort((a, b) => a - b);
  const maxDay = days.length > 0 ? days[days.length - 1] : currentDay;
  const nextCurrentDay = Math.max(currentDay, maxDay);

  const changed =
    nextCurrentDay !== currentDay ||
    days.length !== completedDays.length ||
    days.some((d, i) => d !== completedDays[i]);

  return { completedDays: days, currentDay: nextCurrentDay, changed };
}
