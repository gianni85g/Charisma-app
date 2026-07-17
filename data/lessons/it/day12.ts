import { Lesson } from "../types";

/*
  Italian translation of day12. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Fai pause e parla chiaro",
  description:
    "Usa brevi pause per suonare calmo, chiaro e padrone del discorso.",
  estimatedDurationMinutes: 15,

  skillName: "Parlare chiaro",
  identityFrame:
    "Una persona che parla con chiarezza, fa pause con calma e non corre.",

  content: "",

  identityShift:
    "Stai diventando una persona che parla senza rumore di fondo.\nNon cerchi di sembrare perfetta.\nFai pause di proposito.\nSostituisci gli intercalari con il respiro.\nConcludi i tuoi pensieri con chiarezza.",

  reflectionPrompts: [
    "Quando ho fatto una pausa invece di correre?",
    "Quale intercalare è comparso più spesso oggi?",
    "Quale pausa mi è venuta più naturale?",
    "Domani mi concentrerò su: micro-pausa, pausa d'impatto o frasi brevi.",
  ],

  videos: [
    {
      label: "How to Group Words & Pause for Natural-Sounding English",
      url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
    },
    {
      label: "How to Instantly Stop Saying Um",
      url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
    },
    {
      label: "How to Avoid Filler Words",
      url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il silenzio fa parte di un discorso forte.\nIl Giorno 11 hai allenato la varietà vocale. Oggi alleni il controllo.\nUna breve pausa può rendere le tue parole più forti.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: 'La fretta indebolisce il tuo messaggio.\nRiempire ogni vuoto con "ehm" o "cioè" rende il discorso meno chiaro, e parlare veloce può suonare nervoso anche quando le idee sono buone.',
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Le pause creano sicurezza.\nUna piccola pausa dà tempo al tuo cervello e dà tempo anche a chi ascolta.\nChi parla bene non teme lo spazio. Lo usa.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa la micro-pausa",
      description: "Aggiungi piccole pause tra le idee.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Di' una frase.",
            "Fai una breve pausa dove cambia l'idea.",
            "Tieni il corpo rilassato.",
            "Continua con calma.",
            "Ripeti con 2 frasi nuove.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una micro-pausa è una pausa molto breve dentro una frase.\nSepara un'idea dalla successiva, così il tuo discorso è più facile da seguire.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Fai la pausa dove cambia l'idea:\n\"Ho finito il lavoro, ... e l'ho inviato stamattina.\"\nLa pausa aiuta chi ascolta a seguire il significato.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo ritmo era più lento e più chiaro?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Piccole pause, discorso più chiaro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Group Words & Pause for Natural-Sounding English",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
        },
      ],
    },
    {
      id: 2,
      title: "Usa la pausa d'impatto",
      description: "Fai una pausa prima della frase più importante.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un'idea chiave.",
            "Fermati un momento prima di dirla.",
            "Resta a tuo agio.",
            "Di' la frase chiave con chiarezza.",
            "Fai un'altra pausa prima di proseguire.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una pausa d'impatto arriva subito prima di qualcosa di importante.\nCrea attenzione. Le persone si concentrano in modo naturale su ciò che viene dopo.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Pausa prima del messaggio chiave:\n"C\'è una cosa da sistemare ... la scadenza."\nLa pausa fa risaltare le parole finali.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La pausa ha reso il messaggio più forte?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La pausa ha fatto risaltare le parole chiave.",
          variant: "win",
        },
      ],
    },
    {
      id: 3,
      title: "Sostituisci gli intercalari con il respiro",
      description: "Usa il silenzio al posto degli intercalari.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota quando un intercalare sta per arrivare.",
            "Chiudi la bocca.",
            "Fai un respiro silenzioso.",
            "Lascia che la pausa ci sia.",
            "Poi continua a parlare.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un intercalare compare quando il cervello ha bisogno di un momento.\nUn respiro tranquillo in quello spazio suona più calmo e controllato di un suono.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Invece di:\n"Allora, ehm, penso che dovremmo iniziare adesso."\nProva:\n"Allora ... penso che dovremmo iniziare adesso."\nLa pausa risulta più calma e controllata.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La pausa è stata più potente dell'intercalare?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Un respiro al posto di un intercalare suona più calmo.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Instantly Stop Saying Um",
          url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
        },
      ],
    },
    {
      id: 4,
      title: "Usa frasi brevi",
      description: "Tieni le idee pulite e facili da dire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Di' un pensiero.",
            "Fermati.",
            "Fai una piccola pausa.",
            "Inizia il pensiero successivo da capo.",
            'Evita di collegare tutto con "e..."',
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le frasi lunghe sono più difficili da controllare.\nLe frasi brevi sono più facili da dire con chiarezza, e ogni idea ha una fine netta, così gli intercalari calano.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Versione lunga:\n"Ho chiamato il cliente e poi ho controllato il file e poi ho inviato l\'aggiornamento."\nVersione breve:\n"Ho chiamato il cliente. Poi ho controllato il file. Poi ho inviato l\'aggiornamento."\nLe frasi brevi suonano più chiare e controllate.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Le frasi più brevi hanno ridotto gli intercalari?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Frasi brevi, discorso chiaro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Avoid Filler Words",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
        },
      ],
    },
    {
      id: 5,
      title: "Usa le tue pause oggi",
      description: "Usa pause calme nelle conversazioni reali.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "In 3 conversazioni di oggi, scegline una",
          items: [
            "Usa una micro-pausa tra le idee.",
            "Usa una pausa d'impatto prima di una frase importante.",
            "Sostituisci un intercalare con il silenzio.",
            "Usa frasi brevi per una spiegazione.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Tienilo breve. Tienilo naturale.\nPiccole ripetizioni reali costruiscono l'abitudine più in fretta di lunghe sessioni di pratica.",
        },
        {
          type: "callout",
          title: "Se ti sembra strano",
          text: "Fai la pausa più piccola.\nNon serve forzare il silenzio.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Quale pausa ti è venuta più naturale oggi?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Le pause calme hanno funzionato in una conversazione vera.",
          variant: "win",
        },
      ],
    },
  ],
};
