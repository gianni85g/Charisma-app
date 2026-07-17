import { Lesson } from "../types";

/*
  Italian translation of day02. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day02: Lesson = {
  id: 2,
  day: 2,
  title: "Volto caldo e contatto visivo",
  description: "Usa occhi e viso per far sentire le persone a proprio agio.",
  estimatedDurationMinutes: 15,

  skillName: "Volto caldo e contatto visivo",
  identityFrame: "Una persona con un viso calmo, aperto e amichevole.",

  content: "",

  identityShift:
    "Sei una persona con cui gli altri si sentono a proprio agio.\n\nIl tuo viso è calmo.\nIl tuo sguardo è morbido.\n\nNon cerchi di sembrare amichevole.\nIl tuo calore è naturale.",

  reflectionPrompts: [
    "In quale conversazione ti concentrerai sullo sguardo?",
    "In quale momento di oggi il tuo viso era teso?",
    "Domani mi concentrerò su: occhi, viso o sorriso.",
  ],

  videos: [
    {
      label: "How to Hold Eye Contact",
      url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
    },
    {
      label: "Eye Contact Tips for Showing Confidence",
      url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
    },
    {
      label: "Improve your Smile in 7 Ways",
      url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
    },
    {
      label: "Practicing Eye Contact",
      url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Le persone vedono il tuo viso prima di sentire le tue parole.\nIeri hai allenato la calma dentro. Oggi la mostri fuori.\nUn viso caldo crea connessione.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Il tuo viso non sempre mostra ciò che provi.\nDentro puoi sentirti amichevole, ma il viso può sembrare teso o distratto. Le persone si fidano di ciò che vedono.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Il calore è un'abilità che puoi allenare.\nSguardo morbido. Mascella rilassata. Sorriso naturale.\nCalma dentro + viso caldo = fiducia.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa un contatto visivo calmo",
      description: "Guarda le persone in modo naturale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Guarda una persona per 2-4 secondi.",
            "Tieni il viso rilassato.",
            "Sposta lo sguardo di lato.",
            "Poi torna a guardarla.",
            "Ripeti senza forzare.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il contatto visivo fa sentire le persone viste, ma fissare risulta troppo intenso.\nL'obiettivo è guardare, rilassarti e tornare con naturalezza.",
        },
        {
          type: "paragraph",
          title: "Esempio",
          text: "Quando una persona inizia a parlare, guardala con il viso rilassato.\nDopo qualche secondo sposta lo sguardo di lato, poi torna su di lei.\nÈ molto più calmo che fissare.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo contatto visivo era calmo o teso?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Uno sguardo calmo costruisce fiducia.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Hold Eye Contact",
          url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
        },
      ],
    },
    {
      id: 2,
      title: "Rilassa il viso",
      description: "Mantieni il viso calmo e aperto.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora (3 min)",
          items: [
            "Rilassa la mascella.",
            "Ammorbidisci lo sguardo.",
            "Lascia che il viso si distenda.",
            "Mantieni per qualche secondo.",
            "Ripeti 3 volte.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un viso teso comunica chiusura, e le persone lo percepiscono.\nMascella rilassata e sguardo morbido mostrano calma senza parole.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Senti il viso più rilassato?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Il tuo viso ha detto calma prima ancora che parlassi.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eye Contact Tips for Showing Confidence",
          url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
        },
      ],
    },
    {
      id: 3,
      title: "Usa un sorriso vero",
      description: "Rendi il tuo sorriso naturale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora (3 min)",
          items: [
            "Fai un sorriso finto.",
            "Pensa a qualcosa di piacevole.",
            "Lascia sorridere anche gli occhi.",
            "Senti la differenza.",
            "Mantieni per 5 secondi.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un sorriso finto usa solo la bocca e sembra forzato.\nUn sorriso vero usa anche gli occhi. Risulta caldo e naturale.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il sorriso ti è sembrato vero?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Quel sorriso era vero, e si vede.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improve your Smile in 7 Ways",
          url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
        },
      ],
    },
    {
      id: 4,
      title: "Usalo in una conversazione vera",
      description: "Mostra calore nelle conversazioni.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "In 3 conversazioni di oggi",
          items: [
            "Mantieni il contatto visivo",
            "Tieni il viso morbido",
            "Aggiungi un piccolo sorriso",
          ],
        },
        {
          type: "callout",
          title: "Se ti sembra difficile",
          text: "Resta sul semplice.\nNon serve la perfezione.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Cosa ti è venuto più facile: occhi, viso o sorriso?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "C'è già più calore, e si vede.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Practicing Eye Contact",
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
        },
      ],
    },
  ],
};
