import { Lesson } from "../types";

/*
  Italian translation of day01. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits are omitted
  here on purpose — the app reads those from data/flashcards/it, data/quizzes/it,
  and data/habits/it (the inline copies on the English Lesson are only touched by
  the dev browser). Video labels stay in English: they are the real titles of the
  external YouTube videos, which are in English.
*/
export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Costruisci una presenza calma",
  description: "La calma è la base di una comunicazione forte.",
  estimatedDurationMinutes: 15,

  skillName: "Presenza calma",
  identityFrame:
    "Una persona che resta calma e concentrata in ogni conversazione.",

  content: "",

  identityShift:
    "Stai diventando una persona che resta calma.\n\nNon vai di fretta.\nNon reagisci di scatto.\n\nSei una persona che:\n• Controlla il respiro\n• Rimane stabile\n• Ascolta davvero\n\nChi parla con te si sente più a proprio agio.",

  reflectionPrompts: [
    "Domani, in quale momento farai un respiro lento?",
    "Che cosa ti ricorderà di fare una pausa?",
    "Da 1 a 5, quanta calma hai provato oggi?",
  ],

  videos: [
    {
      label: "5 Min Mindful Breathing",
      url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
    },
    {
      label: "Mindful Presence in 5 Minutes [TEDx]",
      url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
    },
    {
      label: "Do this to calm down instantly",
      url: "https://www.youtube.com/watch?v=vErS61fumLc",
    },
    {
      label: "Being Present | Simon Sinek",
      url: "https://www.youtube.com/shorts/KStbD4dRmAc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il carisma comincia dalla calma.\nPrima di ascoltare le tue parole, le persone sentono come stai.\nOggi alleni la presenza calma: essere davvero presente, stabile e facile da avvicinare.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "La maggior parte delle persone è presente solo a metà in una conversazione.\nAscoltano, ma intanto pensano a cosa dire dopo.\nQuando la tua attenzione si spezza, si spezza anche il legame.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La presenza calma è un'abilità che si allena, non un tratto del carattere.\nRespiro lento → corpo rilassato → voce ferma → mente più lucida.\nUn respiro calmo crea una presenza calma.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Fai 5 minuti di respirazione calma",
      description:
        "Usa la respirazione lenta per creare una base calma prima di iniziare la giornata.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Siediti con la schiena dritta, in un posto tranquillo.",
            "Imposta un timer di 5 minuti.",
            "Inspira per 4 secondi.",
            "Espira per 6 secondi.",
            "Rilassa le spalle.",
            "Se la mente si distrae, torna con calma al respiro.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il respiro è il modo più rapido per calmare il corpo.\nUn corpo più calmo significa una voce più ferma e una mente più lucida. Se la mente si distrae, è normale. Ogni volta che torni al respiro, alleni la presenza.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Dopo qualche respiro, senti il corpo anche solo un po' più rilassato?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai creato una base calma prima ancora di cominciare la giornata.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
        },
      ],
    },
    {
      id: 2,
      title: "Fai un reset prima di parlare",
      description: "Inizia le conversazioni con presenza calma.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una conversazione di oggi: una chiamata, un messaggio, una riunione o due chiacchiere.",
            "Prima, fai 3 respiri lenti.",
            "Rilassa le spalle.",
            'Dentro di te, dì: "Sono qui."',
            "Poi inizia a parlare.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Molte persone arrivano già di corsa alle conversazioni.\nUn breve reset aiuta il corpo a rallentare prima che tu parli.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai sentito più calma prima di parlare?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai iniziato la conversazione dalla calma, non dalla tensione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mindful Presence in 5 Minutes [TEDx]",
          url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
        },
      ],
    },
    {
      id: 3,
      title: "Usa la Pausa Potente",
      description: "Mantieni la calma quando sale la tensione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Quando sale la tensione, inspira per 4 secondi.",
            "Espira per 6 secondi.",
            "Completa il respiro.",
            "Poi parla.",
          ],
        },
        {
          type: "bullets",
          title: "Quando ti serve",
          items: [
            "Petto contratto",
            "Pensieri veloci",
            "La voglia di interrompere",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La Pausa Potente è un respiro lento prima di parlare.\nTi aiuta a mantenere la calma e a pensare con lucidità, soprattutto quando vorresti reagire troppo in fretta.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai sentito la voce più ferma?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Mantenere la calma sotto pressione fa guadagnare rispetto.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Do this to calm down instantly",
          url: "https://www.youtube.com/watch?v=vErS61fumLc",
        },
      ],
    },
    {
      id: 4,
      title: "Rendi la calma un'abitudine quotidiana",
      description: "Allena la presenza calma durante tutta la giornata.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli 3 gesti quotidiani semplici, come aprire una porta, sederti o prendere il telefono.",
            "Ogni volta che ne fai uno: fai un respiro lento.",
            "Rilassa le spalle.",
            "Riporta l'attenzione al momento presente.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La presenza calma si rafforza quando la ripeti nei momenti normali.\nNon ti serve una situazione perfetta. Ti bastano piccoli promemoria.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Un gesto semplice ti ha ricordato di rallentare?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Piccoli promemoria, presenza calma per tutto il giorno.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Being Present | Simon Sinek",
          url: "https://www.youtube.com/shorts/KStbD4dRmAc",
        },
      ],
    },
  ],
};
