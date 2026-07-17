import type { Tool } from "../index";

/*
  French tool overrides, keyed by tool id. Partial by design: any tool not
  present here falls back to English (see the getters in ../index.ts). Provide a
  full translated Tool object to translate one.
*/
export const TOOLS_FR: Partial<Record<string, Tool>> = {};
