// Shared local-timezone date helpers.
//
// IMPORTANT: never parse a "YYYY-MM-DD" string with `new Date(str)` — the JS
// spec treats date-only strings as UTC midnight, which lands on the *previous*
// local day in any timezone behind UTC and shifts all day math off by one.

/**
 * Parses a "YYYY-MM-DD" string as midnight in the device's local timezone.
 */
export function parseLocalDate(dateStr: string): Date {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
}

/**
 * Formats a Date as "YYYY-MM-DD" using the device's local timezone.
 */
export function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}
