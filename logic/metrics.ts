// Measurement Phase 0 (ROADMAP §12) — a lightweight, offline, local-only
// activation funnel. No third-party SDK, no backend: just timestamps and
// counters in AsyncStorage so onboarding (§7.1) and Charisma Tools (§11) can
// later be validated against real behaviour. A remote sink can be layered on
// later without changing the capture API.
//
// Shape follows the codebase convention: pure reducers (unit-tested, no I/O)
// with a thin, serialized async wrapper around a single storage key.

import AsyncStorage from "@react-native-async-storage/async-storage";
import { formatLocalDate } from "@/utils/date";

const METRICS_KEY = "charisma30_metrics";

export interface MetricsState {
  /** Milestone name -> first-occurrence ISO timestamp (idempotent). */
  events: Record<string, string>;
  /** Repeatable event name -> count. */
  counters: Record<string, number>;
  /** YYYY-MM-DD of the first ever open (anchors day-2 return). */
  firstOpenDate: string | null;
  /** YYYY-MM-DD of the most recent open. */
  lastOpenDate: string | null;
}

export function emptyMetrics(): MetricsState {
  return { events: {}, counters: {}, firstOpenDate: null, lastOpenDate: null };
}

/* ======================
   PURE REDUCERS (no I/O)
====================== */

/** Records a milestone's first occurrence only — idempotent (returns the same
 *  reference when the event already exists, so callers can skip the write). */
export function applyEvent(
  state: MetricsState,
  name: string,
  isoTs: string,
): MetricsState {
  if (state.events[name]) return state;
  return { ...state, events: { ...state.events, [name]: isoTs } };
}

/** Increments a repeatable counter. */
export function applyCounter(state: MetricsState, name: string): MetricsState {
  const next = (state.counters[name] ?? 0) + 1;
  return { ...state, counters: { ...state.counters, [name]: next } };
}

/** Records an app open: stamps first_open + firstOpenDate once, bumps the
 *  app_opens counter, updates lastOpenDate, and sets day2_return once when the
 *  open lands on a calendar date later than the first open. */
export function applyOpen(
  state: MetricsState,
  isoTs: string,
  todayDate: string,
): MetricsState {
  let next = applyCounter(state, "app_opens");
  next = applyEvent(next, "first_open", isoTs);
  const firstOpenDate = next.firstOpenDate ?? todayDate;
  next = { ...next, firstOpenDate, lastOpenDate: todayDate };
  if (todayDate > firstOpenDate) {
    next = applyEvent(next, "day2_return", isoTs);
  }
  return next;
}

/* ======================
   ASYNC WRAPPERS (serialized I/O)
====================== */

// All writes funnel through one promise chain so near-simultaneous calls
// (e.g. recordOpen on foreground + recordCounter on completion) can't lose an
// update via interleaved read-modify-write.
let writeChain: Promise<void> = Promise.resolve();

async function readMetrics(): Promise<MetricsState> {
  try {
    const stored = await AsyncStorage.getItem(METRICS_KEY);
    if (!stored) return emptyMetrics();
    return { ...emptyMetrics(), ...JSON.parse(stored) };
  } catch {
    return emptyMetrics();
  }
}

function enqueue(mutate: (s: MetricsState) => MetricsState): Promise<void> {
  const run = writeChain.then(async () => {
    const current = await readMetrics();
    const next = mutate(current);
    if (next === current) return;
    await AsyncStorage.setItem(METRICS_KEY, JSON.stringify(next));
  });
  // Keep the chain alive (and swallowed) regardless of any failure, and hand
  // callers a caught promise so fire-and-forget calls never reject unhandled.
  writeChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run.catch(() => undefined);
}

/** Records a milestone's first occurrence (idempotent). */
export function recordEvent(name: string): Promise<void> {
  return enqueue((s) => applyEvent(s, name, new Date().toISOString()));
}

/** Increments a repeatable counter. */
export function recordCounter(name: string): Promise<void> {
  return enqueue((s) => applyCounter(s, name));
}

/** Records an app open (first_open / app_opens / day2_return). */
export function recordOpen(): Promise<void> {
  const now = new Date();
  return enqueue((s) => applyOpen(s, now.toISOString(), formatLocalDate(now)));
}

/** Reads the current metrics snapshot (e.g. for the dev viewer). */
export async function getMetrics(): Promise<MetricsState> {
  return readMetrics();
}

/** Wipes all metrics — called from resetProgress (a reset is a fresh start, so
 *  stale pre-reset funnel timestamps would be misleading). */
export async function clearMetrics(): Promise<void> {
  await writeChain.catch(() => undefined);
  await AsyncStorage.removeItem(METRICS_KEY);
}
