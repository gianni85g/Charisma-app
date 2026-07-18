import type { Tool } from "../index";

/*
  Italian tool overrides, keyed by tool id. Full translated Tool objects — same
  structure/ids/config as the English source in ../index.ts; only display copy
  (name, description, technique names/blurbs, step prompts/subs) is translated.
  Any tool not present here falls back to English.
*/
export const TOOLS_IT: Partial<Record<string, Tool>> = {
  presence_reset: {
    id: "presence_reset",
    name: "Reset della presenza",
    description:
      "Un reset di respirazione guidato: fallo per 1, 3 o 5 minuti. Aprilo ogni volta che hai bisogno di ritrovare stabilità.",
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
    name: "Reset di radicamento",
    description:
      "Un breve reset emotivo per ansia, tensione o sovraccarico. Scegli una tecnica e falla per 1, 3 o 5 minuti.",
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
          blurb: "Radicati attraverso i sensi",
          icon: "eye",
          steps: [
            {
              prompt: "5 cose che puoi vedere",
              sub: "Guardati intorno e nominale lentamente.",
              kind: "sense",
            },
            {
              prompt: "4 cose che puoi sentire",
              sub: "Vicine e lontane.",
              kind: "sense",
            },
            {
              prompt: "3 cose che puoi toccare",
              sub: "I tuoi piedi, la sedia, l'aria.",
              kind: "sense",
            },
            {
              prompt: "2 cose che puoi odorare",
              sub: "O due profumi che ti piacciono.",
              kind: "sense",
            },
            {
              prompt: "1 cosa che puoi gustare",
              sub: "O un respiro lento attraverso la bocca.",
              kind: "sense",
            },
          ],
        },
        {
          id: "tension",
          name: "Sciogli la tensione",
          blurb: "Contrai, poi lascia andare",
          icon: "activity",
          steps: [
            {
              prompt: "Spalle",
              sub: "Alzale verso le orecchie, tieni… poi lasciale cadere.",
              kind: "body",
            },
            {
              prompt: "Mascella e viso",
              sub: "Contrai, tieni… poi ammorbidisci.",
              kind: "body",
            },
            {
              prompt: "Mani",
              sub: "Stringi i pugni, tieni… poi apri.",
              kind: "body",
            },
            {
              prompt: "Pancia",
              sub: "Contrai, tieni… poi rilascia.",
              kind: "body",
            },
            {
              prompt: "Tutto il corpo",
              sub: "Contrai tutto, tieni… poi lascia andare.",
              kind: "body",
            },
          ],
        },
        {
          id: "name",
          name: "Dai un nome all'emozione",
          blurb: "Etichetta ciò che c'è",
          icon: "tag",
          steps: [
            {
              prompt: "Cosa stai provando adesso?",
              sub: "Non serve risolverlo, basta notarlo.",
              kind: "reflect",
            },
            {
              prompt: "Dove lo senti?",
              sub: "Petto, gola, stomaco, spalle?",
              kind: "reflect",
            },
            {
              prompt: "Dagli una parola",
              sub: "Ansioso. Teso. Stanco. Irrequieto.",
              kind: "reflect",
            },
            {
              prompt: "Lascia che ci sia",
              sub: "Nominarlo già lo ammorbidisce.",
              kind: "reflect",
            },
          ],
        },
        {
          id: "stop",
          name: "STOP",
          blurb: "Fermati · respira · osserva · prosegui",
          icon: "octagon",
          steps: [
            {
              prompt: "Fermati",
              sub: "Metti in pausa qualsiasi cosa tu stia facendo.",
              kind: "reflect",
            },
            {
              prompt: "Fai un respiro",
              sub: "Un respiro lento, dentro e fuori.",
              kind: "breath",
            },
            {
              prompt: "Osserva",
              sub: "Cosa stai pensando, provando, percependo?",
              kind: "reflect",
            },
            {
              prompt: "Prosegui",
              sub: "Scegli la prossima mossa con intenzione.",
              kind: "reflect",
            },
          ],
        },
      ],
    },
  },
};
