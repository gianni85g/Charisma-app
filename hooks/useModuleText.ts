import { useT } from "@/hooks/useT";

/*
  Translated display text (name + day-range subtitle) for a training module,
  keyed by module id (1 = Presence, 2 = Expression, 3 = Connection). The module
  VISUALS (colors, icons, gradients, day ranges) stay language-independent in
  utils/moduleVisuals.ts + data/trainingStages.ts — only these labels translate,
  so display sites read the name/subtitle from here while everything else keeps
  using the visual object. English is the fallback.
*/

const MODULE_SLUG = {
  1: "presence",
  2: "expression",
  3: "connection",
} as const;

type ModuleSlug = (typeof MODULE_SLUG)[keyof typeof MODULE_SLUG];

export interface ModuleText {
  name: string;
  subtitle: string;
}

export function useModuleText(): (id: number) => ModuleText {
  const t = useT();
  return (id: number) => {
    const slug: ModuleSlug = MODULE_SLUG[id as 1 | 2 | 3] ?? "presence";
    return {
      name: t(`module.${slug}.name`),
      subtitle: t(`module.${slug}.subtitle`),
    };
  };
}
