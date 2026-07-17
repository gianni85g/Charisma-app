import { Lesson } from "../types";

/*
  Italian translation of day03. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day03: Lesson = {
  id: 3,
  day: 3,
  title: "Postura calma",
  description: "Usa la postura per sentire calma e mostrare stabilità.",
  estimatedDurationMinutes: 15,

  skillName: "Postura calma",
  identityFrame: "Una persona che sta in piedi, si siede e si muove con calma.",

  content: "",

  identityShift:
    "Stai diventando una persona che porta la calma nel corpo.\nResti stabile sotto pressione.\nOccupi il tuo spazio con calma.\nLe persone lo sentono.",

  reflectionPrompts: [
    "Quando la postura aperta ha cambiato come mi sentivo oggi?",
    "Quando ho notato una postura chiusa oggi?",
    "Domani mi concentrerò su: mento dritto, mani visibili o un primo passo lento.",
  ],

  videos: [
    {
      label: "5 Ways to Look More Confident",
      url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
    },
    {
      label: "8 Power Poses: Body Language and Confidence",
      url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
    },
    {
      label: "Be as Confident as a Superhero with this Pose",
      url: "https://www.youtube.com/watch?v=qWuvUifntAc",
    },
    {
      label: "Empowering with Body Language [TED]",
      url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il tuo corpo parla prima delle tue parole.\nIl Giorno 2 hai allenato la calma con il viso. Oggi la alleni con la postura.\nLa vera sicurezza appare rilassata, aperta e stabile.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Quando la postura si chiude, le persone leggono la tensione nel tuo corpo.\nSpalle cadenti e testa bassa ti fanno sembrare una persona insicura, anche quando stai bene.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Una postura calma crea una presenza calma.\nNon devi sembrare più grande. Devi sembrare stabile.\nSchiena dritta. Petto aperto. Spalle rilassate. Respiro calmo.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Assumi una postura alta e rilassata",
      description: "Usa la postura per trasmettere calma e stabilità.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Stai in piedi con i piedi alla larghezza dei fianchi.",
            "Distribuisci il peso in modo uniforme.",
            "Allunga dolcemente la testa verso l'alto.",
            "Apri il petto senza forzare.",
            "Rilassa le spalle.",
            "Tieni il mento dritto.",
            "Fai un respiro lento.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La postura cambia come ti senti e come gli altri ti leggono.\nNon forzare una posa potente. Alta, aperta e rilassata: basta questo.",
        },
        {
          type: "callout",
          title: "Reset se c'è tensione",
          text: "Pianta i piedi. Allungati verso l'alto. Apri il petto. Rilassa le spalle. Mento dritto. Respiro lento.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il corpo ti sembra più aperto o più contratto?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una postura alta e rilassata comunica stabilità.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Ways to Look More Confident",
          url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
        },
      ],
    },
    {
      id: 2,
      title: "Siediti con calma",
      description: "Siedi con calma e attenzione.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Fai questo ora: posizione base",
          items: [
            "Piedi ben appoggiati",
            "Schiena dritta",
            "Petto aperto",
            "Spalle rilassate",
            "Mani visibili",
          ],
        },
        {
          type: "bullets",
          title: "Usalo in conversazione",
          items: [
            "Inclinati leggermente in avanti mentre ascolti.",
            "Tieni le mani visibili.",
            "Siedi con la schiena dritta mentre parli.",
            "Usa gesti a mani aperte.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Come ti siedi influisce su quanto sembri presente.\nUna seduta calma comunica apertura e voglia di ascoltare.",
        },
        {
          type: "callout",
          title: "Reset rapido",
          text: "Pianta i piedi. Schiena dritta. Petto aperto. Spalle rilassate.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Come ti siedi: in modo aperto o chiuso?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Trasmetti più calma e presenza.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "8 Power Poses: Body Language and Confidence",
          url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
        },
      ],
    },
    {
      id: 3,
      title: "Entra con calma",
      description: "Muoviti in modo stabile.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fermati un attimo prima di entrare.",
            "Fai un respiro lento.",
            "Tieni il mento dritto.",
            "Rilassa le spalle.",
            "Entra un po' più lentamente del solito.",
            "Fai un breve contatto visivo.",
          ],
        },
        {
          type: "bullets",
          title: "Punti chiave mentre cammini",
          items: [
            "Sguardo in avanti",
            "Spalle rilassate",
            "Schiena dritta",
            "Braccia che oscillano in modo naturale",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone calme non hanno fretta.\nCome entri in una stanza definisce la prima impressione che gli altri hanno di te.",
        },
        {
          type: "callout",
          title: "Reset privato",
          text: "Prima di un momento importante, resta in piedi con la schiena dritta per 30-60 secondi e respira lentamente. Poi entra.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo ingresso è stato calmo o di fretta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Ingresso calmo, prima impressione calma.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Be as Confident as a Superhero with this Pose",
          url: "https://www.youtube.com/watch?v=qWuvUifntAc",
        },
      ],
    },
    {
      id: 4,
      title: "Allena la postura calma",
      description: "Usa i reset di postura durante la giornata.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora: i tuoi 3 momenti",
          items: [
            "Prima di una riunione",
            "Durante una conversazione",
            "Quando entri in una stanza",
          ],
        },
        {
          type: "callout",
          title: "Reset di 10 secondi",
          text: "Pianta i piedi. Allungati verso l'alto. Apri il petto. Rilassa le spalle. Mento dritto. Respiro lento.",
          variant: "insight",
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un reset di 10 secondi nei momenti reali trasforma la postura in abitudine.\nPiccole ripetizioni battono lunghe sessioni di pratica.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Quale reset ti è venuto più facile oggi?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Tre reset al giorno trasformano la postura in abitudine.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empowering with Body Language [TED]",
          url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
        },
      ],
    },
  ],
};
