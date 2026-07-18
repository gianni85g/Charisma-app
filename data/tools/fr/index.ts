import type { Tool } from "../index";

/*
  French tool overrides, keyed by tool id. Full translated Tool objects — same
  structure/ids/config as the English source in ../index.ts; only display copy
  (name, description, technique names/blurbs, step prompts/subs) is translated.
  Any tool not present here falls back to English.
*/
export const TOOLS_FR: Partial<Record<string, Tool>> = {
  presence_reset: {
    id: "presence_reset",
    name: "Reset de présence",
    description:
      "Un reset de respiration guidé : lance-le pour 1, 3 ou 5 minutes. Ouvre-le chaque fois que tu as besoin de te stabiliser.",
    type: "breathing",
    unlockedByDay: 1,
    icon: "wind",
    config: {
      inhaleSec: 4,
      exhaleSec: 6,
      durationSec: 60,
      durationOptions: [60, 180, 300],
    },
  },
  grounding_reset: {
    id: "grounding_reset",
    name: "Reset d'ancrage",
    description:
      "Un court reset émotionnel pour l'anxiété, la tension ou le trop-plein. Choisis une technique et lance-la pour 1, 3 ou 5 minutes.",
    type: "grounding",
    unlockedByDay: 5,
    icon: "anchor",
    config: {
      durationSec: 60,
      durationOptions: [60, 180, 300],
      techniques: [
        {
          id: "senses",
          name: "5-4-3-2-1",
          blurb: "Ancre-toi par tes sens",
          icon: "eye",
          steps: [
            {
              prompt: "5 choses que tu peux voir",
              sub: "Regarde autour de toi et nomme-les lentement.",
              kind: "sense",
            },
            {
              prompt: "4 choses que tu peux entendre",
              sub: "Proches et lointaines.",
              kind: "sense",
            },
            {
              prompt: "3 choses que tu peux ressentir",
              sub: "Tes pieds, ta chaise, l'air.",
              kind: "sense",
            },
            {
              prompt: "2 choses que tu peux sentir",
              sub: "Ou deux odeurs que tu aimes.",
              kind: "sense",
            },
            {
              prompt: "1 chose que tu peux goûter",
              sub: "Ou une respiration lente par la bouche.",
              kind: "sense",
            },
          ],
        },
        {
          id: "tension",
          name: "Relâche la tension",
          blurb: "Contracte, puis relâche",
          icon: "activity",
          steps: [
            {
              prompt: "Épaules",
              sub: "Monte-les vers les oreilles, tiens… puis laisse tomber.",
              kind: "body",
            },
            {
              prompt: "Mâchoire et visage",
              sub: "Crispe, tiens… puis détends.",
              kind: "body",
            },
            {
              prompt: "Mains",
              sub: "Serre les poings, tiens… puis ouvre.",
              kind: "body",
            },
            {
              prompt: "Ventre",
              sub: "Contracte, tiens… puis relâche.",
              kind: "body",
            },
            {
              prompt: "Tout le corps",
              sub: "Contracte tout, tiens… puis lâche.",
              kind: "body",
            },
          ],
        },
        {
          id: "name",
          name: "Nomme l'émotion",
          blurb: "Mets un mot sur ce qui est là",
          icon: "tag",
          steps: [
            {
              prompt: "Que ressens-tu en ce moment ?",
              sub: "Pas besoin de le régler — remarque-le, c'est tout.",
              kind: "reflect",
            },
            {
              prompt: "Où le ressens-tu ?",
              sub: "Poitrine, gorge, ventre, épaules ?",
              kind: "reflect",
            },
            {
              prompt: "Donne-lui un mot",
              sub: "Anxieux. Tendu. Fatigué. Agité.",
              kind: "reflect",
            },
            {
              prompt: "Laisse-le être là",
              sub: "Le nommer l'adoucit déjà.",
              kind: "reflect",
            },
          ],
        },
        {
          id: "stop",
          name: "STOP",
          blurb: "Stop · respire · observe · continue",
          icon: "octagon",
          steps: [
            {
              prompt: "Stop",
              sub: "Mets en pause ce que tu fais.",
              kind: "reflect",
            },
            {
              prompt: "Prends une respiration",
              sub: "Une respiration lente, à l'inspiration et à l'expiration.",
              kind: "breath",
            },
            {
              prompt: "Observe",
              sub: "Que penses-tu, que ressens-tu, que perçois-tu ?",
              kind: "reflect",
            },
            {
              prompt: "Continue",
              sub: "Choisis ton prochain geste avec intention.",
              kind: "reflect",
            },
          ],
        },
      ],
    },
  },
};
