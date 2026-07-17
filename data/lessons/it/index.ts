import type { Lesson } from "../types";
import { day01 } from "./day01";

/*
  Italian lesson overrides, keyed by day. Partial by design: any day NOT present
  here renders the English lesson (see resolveLessons in ../index.ts), so the app
  works fully before Italian copy lands. As each day is translated, add a
  `day01.ts` … `day30.ts` file (a full, faithfully translated `Lesson`) and map
  it here. Faithful 1:1 translation — same structure and block/step counts as the
  English source; no editorial changes.
*/
export const LESSONS_IT: Partial<Record<number, Lesson>> = {
  1: day01,
};
