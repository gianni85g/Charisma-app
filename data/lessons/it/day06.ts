import { Lesson } from "../types";

/*
  Italian translation of day06. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day06: Lesson = {
  id: 6,
  day: 6,
  title: "Voce calma e chiara",
  description: "Rallenta, parla con chiarezza e chiudi bene le frasi.",
  estimatedDurationMinutes: 15,

  skillName: "Chiarezza vocale",
  identityFrame: "Una persona con una voce calma, chiara e stabile.",

  content: "",

  identityShift:
    "Stai diventando una persona che parla in modo calmo e chiaro.\nParli sul respiro.\nRallenti.\nChiudi le frasi con chiarezza.\nLa tua voce ora mostra controllo.",

  reflectionPrompts: [
    "Quando parlare più lentamente ha reso più chiaro il mio messaggio?",
    "Ho chiuso l'ultima parola con chiarezza?",
    "Quando ho notato gli intercalari?",
    "Quale abitudine vocale allenerò domani?",
  ],

  videos: [
    {
      label: "Breathing Exercises for Confident Public Speaking",
      url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
    },
    {
      label: "The 2 Biggest Benefits of Pausing",
      url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
    },
    {
      label: "Downward Inflection",
      url: "https://www.youtube.com/watch?v=27X3f8vzM20",
    },
    {
      label: "Train Your Voice to Sound Deep and Powerful",
      url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Hai allenato la calma nel corpo, nel viso e nella postura.\nOra alleni come suoni.\nOggi ti eserciti a parlare con stabilità, chiarezza e controllo.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Le persone sentono la sicurezza nella tua voce, non solo nelle tue parole.\nParlare di fretta, finali che salgono e intercalari fanno sembrare incerto anche un messaggio forte.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Chi parla con calma non ha bisogno di alzare la voce.\nRallenta. Fa pause. Chiude le frasi con chiarezza.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Parla sul respiro",
      description: "Di' una frase breve a ogni espirazione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora (3 min)",
          items: [
            "Rilassa la mascella.",
            "Inspira in silenzio.",
            "Di' una frase breve mentre espiri.",
            "Fermati e aspetta la prossima inspirazione.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Quando parli insieme al respiro, la tua voce suona più calma.\nTi aiuta anche a non correre.",
        },
        {
          type: "callout",
          title: "Usalo",
          text: "Di' una frase breve in un respiro. Pausa. Poi di' la frase successiva nel respiro successivo.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La tua voce suona calma e stabile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Breathing Exercises for Confident Public Speaking",
          url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
        },
      ],
    },
    {
      id: 2,
      title: "Rallenta un po'",
      description: "Parla un po' più lentamente per farti capire meglio.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora (3 min)",
          items: [
            "Registra una breve presentazione di te.",
            "Riascoltala.",
            "Ripetila un po' più lentamente del normale.",
            "Aggiungi una piccola pausa dopo ogni idea principale.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Quando rallenti un po', le persone ascoltano con più attenzione.\nAll'inizio ti sembrerà troppo lento. È normale. Agli altri suona chiaro e calmo.",
        },
        {
          type: "callout",
          title: "Usalo",
          text: "Prima versione: Ciao sono Alex e lavoro nel marketing.\nSeconda versione: Ciao. Sono Alex. Lavoro nel marketing.\nLa versione più lenta suona più chiara.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Un discorso chiaro comunica più sicurezza.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 2 Biggest Benefits of Pausing",
          url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
        },
      ],
    },
    {
      id: 3,
      title: "Chiudi l'ultima parola",
      description: "Concludi la frase con un tono più basso.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora (3 min)",
          items: [
            "Di': Questo è il mio piano.",
            "Abbassa il tono su piano.",
            "Di': Me ne occupo io.",
            "Abbassa il tono sul finale.",
            "Completa l'ultima parola prima di riprendere fiato.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I finali che salgono possono suonare incerti.\nUn finale più basso suona più chiaro e sicuro.",
        },
        {
          type: "callout",
          title: "Usalo",
          text: "Confronta questi due finali.\nPotrebbe funzionare?\nPotrebbe funzionare.\nIl secondo suona più sicuro.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La tua voce suona più sicura.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Downward Inflection",
          url: "https://www.youtube.com/watch?v=27X3f8vzM20",
        },
      ],
    },
    {
      id: 4,
      title: "Pausa al posto degli intercalari",
      description: "Usa una breve pausa al posto degli intercalari.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora (3 min)",
          items: [
            "Nota il tuo intercalare più frequente.",
            "Quando senti che sta arrivando, chiudi le labbra.",
            "Fai una pausa di un secondo.",
            "Continua con una frase chiara.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Gli intercalari indeboliscono il tuo messaggio.\nUna breve pausa lo rende più forte.",
        },
        {
          type: "callout",
          title: "Usalo",
          text: "Invece di dire: ehm, penso che...\nfai una pausa e dici: penso che...\nLa pausa suona più forte.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Il silenzio rende le tue parole più forti.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Train Your Voice to Sound Deep and Powerful",
          url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
        },
      ],
    },
  ],
};
