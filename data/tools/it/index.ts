import type { Tool } from "../index";

/*
  Italian tool overrides, keyed by tool id. Partial by design: any tool not
  present here falls back to English (see the getters in ../index.ts). Provide a
  full translated Tool object (name, description, and — for grounding tools —
  technique names/blurbs and every step prompt/sub) to translate one.
*/
export const TOOLS_IT: Partial<Record<string, Tool>> = {};
