import { Lesson } from "../types";

/*
  Italian translation of day29. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Guida senza spingere",
  description:
    "Aiuta le persone ad andare avanti con rispetto, domande e feedback chiari.",
  estimatedDurationMinutes: 15,

  skillName: "Influenza rispettosa",
  identityFrame:
    "Una persona che guida con chiarezza, fa buone domande e dà feedback equi.",

  content: "",

  identityShift:
    "Stai diventando una persona che guida senza forzare.\nNon cerchi di controllare le persone.\nGuidi con le domande.\nOffri idee con leggerezza.\nDai feedback in modo chiaro ed equo.\nQuesta è influenza rispettosa.",

  reflectionPrompts: [
    "Quale domanda ha guidato meglio qualcuno oggi?",
    "Il mio suggerimento è sembrato leggero o insistente?",
    "Ho dato feedback con i fatti invece che con il giudizio?",
    "Domani mi concentrerò su: domande, opzioni o feedback chiari.",
  ],

  videos: [
    {
      label: "How to Develop Influence as a Leader",
      url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
    },
    {
      label: "Unlocking the Power of Great Questions",
      url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
    },
    {
      label: "How to Influence People as a Leader",
      url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
    },
    {
      label: "Give Feedback with Situation-Behavior-Impact (SBI)",
      url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "La pressione crea resistenza.\nIl Giorno 28 hai praticato il dissenso rispettoso. Oggi pratichi l'influenza rispettosa.\nGuida le persone con domande, opzioni e feedback equi invece che con la forza.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Quando le persone si sentono spinte, si mettono sulla difensiva.\nQuando si sentono rispettate, restano più aperte. La guida funziona meglio quando le persone sentono ancora di poter scegliere.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "L'influenza rispettosa inizia dalla curiosità.\nChiedi di più. Spingi di meno. Offri le idee come opzioni. Usa i fatti quando dai feedback.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa la mentalità del potere gentile",
      description: "Guida con rispetto e curiosità.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Tieni la voce calma.",
            "Ascolta prima di dare la tua opinione.",
            "Chiedi presto il suo punto di vista.",
            "Rifletti una parte di ciò che ha detto.",
            "Tieni breve il tuo punto.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone resistono alla pressione, anche quando il consiglio è utile.\nRispondono meglio quando prima si sentono rispettate e ascoltate.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un collega ti porta un\'idea di cui non sei sicuro.\n\nInvece di correggerlo subito, dici:\n"Spiegami prima come la vedi tu."\n\nSpiega di più.\nOra si sente ascoltato, e tu hai più spazio per guidare bene la conversazione.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Sei rimasto curioso prima di cercare di indirizzare la conversazione?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai ridotto la resistenza prima di dare il tuo contributo.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Develop Influence as a Leader",
          url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
        },
      ],
    },
    {
      id: 2,
      title: "Guida con le domande",
      description: "Usa domande aperte per guidare il pensiero.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Chiedi quale risultato vuole.",
            "Chiedi cosa non è chiaro.",
            "Chiedi qual è il prossimo passo più semplice.",
            "Dai tempo per pensare.",
            "Evita di rispondere troppo in fretta al posto suo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone si fidano più delle proprie conclusioni che delle istruzioni.\nUna buona domanda le aiuta a pensare con chiarezza senza sentirsi spinte.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un amico è bloccato su come iniziare un progetto.\n\nInvece di dire:\n"Fai prima questo."\n\nChiedi:\n"Qual è il primo passo più semplice che renderebbe tutto più facile?"\n\nSi ferma un attimo e trova da solo un\'azione chiara.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua domanda ha aiutato l'altra persona a pensare da sola?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai guidato il pensiero senza prenderne il controllo.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Unlocking the Power of Great Questions",
          url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
        },
      ],
    },
    {
      id: 3,
      title: "Offri le idee come opzioni",
      description: "Presenta i suggerimenti senza pressione.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Fai questo ora: usa una di queste frasi",
          items: [
            '"Un\'opzione potrebbe essere..."',
            '"Un\'altra possibilità è..."',
            '"Potremmo provare..."',
            '"Tu che ne pensi?"',
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un'idea è più facile da accogliere quando suona come un'opzione.\nI comandi creano resistenza. Le opzioni invitano alla collaborazione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Il tuo gruppo non sa come testare una nuova idea.\n\nDici:\n\"Un'opzione potrebbe essere provarla prima con un piccolo gruppo. Che ne pensate?\"\n\nL'idea arriva più facilmente perché non suona imposta.\nOra il gruppo inizia a discuterne insieme.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo suggerimento è suonato come un'opzione invece che come un comando?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso più facile la collaborazione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Influence People as a Leader",
          url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
        },
      ],
    },
    {
      id: 4,
      title: "Dai un feedback equo",
      description: "Usa situazione, comportamento e impatto.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nomina la situazione.",
            "Descrivi il comportamento che hai notato.",
            "Spiega l'impatto.",
            "Tieni il tono calmo.",
            "Chiedi il suo punto di vista.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un feedback specifico sembra più equo di una critica vaga.\nI fatti rendono il feedback più facile da discutere senza sentirsi attaccati.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Devi dare un feedback dopo una discussione di gruppo.\n\nDici:\n"Nella riunione di ieri hai interrotto un paio di volte, e questo ha reso più difficile per gli altri finire i loro punti. Tu come l\'hai vissuta?"\n\nIl feedback resta specifico.\nLa conversazione diventa più facile da affrontare senza colpe.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai descritto la situazione con chiarezza invece di giudicare la persona?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai dato feedback senza dare la colpa.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Give Feedback with Situation-Behavior-Impact (SBI)",
          url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
        },
      ],
    },
  ],
};
