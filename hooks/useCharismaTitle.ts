import { useT } from "@/hooks/useT";

/*
  Translated charisma level title (Grounded / Aware / Expressive / Magnetic /
  Charismatic), keyed by level 1-5. Mirrors getCharismaTitle in
  logic/charismaPoints.ts (which stays the English source), but resolves the
  display string for the active language. English is the fallback.
*/
export function useCharismaTitle(): (level: number) => string {
  const t = useT();
  return (level: number) => {
    const n = Math.min(Math.max(Math.round(level), 1), 5) as 1 | 2 | 3 | 4 | 5;
    return t(`level.${n}`);
  };
}
