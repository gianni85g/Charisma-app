import { Lesson } from "../types";

/*
  Italian translation of day19. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day19: Lesson = {
  id: 19,
  day: 19,
  title: "Guida un gruppo con chiarezza",
  description:
    "Aiuta un gruppo a concentrarsi, seguire e concludere con chiarezza.",
  estimatedDurationMinutes: 15,

  skillName: "Chiarezza di gruppo",
  identityFrame:
    "Una persona che porta una struttura calma nelle conversazioni di gruppo.",

  content: "",

  identityShift:
    "Stai diventando una persona che aiuta i gruppi a concentrarsi.\nNon cerchi di dominare la stanza.\nDai la direzione all'inizio.\nTieni l'attenzione su ciò che conta.\nFai avanzare il gruppo con calma.\nQuesta è una guida di gruppo calma.",

  reflectionPrompts: [
    "Quando ho aiutato un gruppo a concentrarsi oggi?",
    "Quando una conversazione ha iniziato a divagare?",
    "Ho chiuso con un risultato chiaro?",
    "Domani mi concentrerò su: obiettivo, percorso o risultato.",
  ],

  videos: [
    {
      label: "How to Lead a Meeting Effectively",
      url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
    },
    {
      label: "How and Why to Write Meeting Agendas like a Pro",
      url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
    },
    {
      label: "How to Run an Effective Meeting 5 Tips",
      url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
    },
    {
      label: "How to Speak Clearly and Confidently by Backing Up What You Say",
      url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "I gruppi hanno bisogno di direzione.\nIl Giorno 18 hai allenato un linguaggio chiaro e credibile. Oggi usi la chiarezza per guidare un gruppo.\nNon devi dominare la stanza. Devi aiutare le persone a concentrarsi, seguire e concludere.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Molte conversazioni di gruppo divagano.\nLe persone parlano, ma la stanza non avanza. Nessun focus chiaro, nessun percorso chiaro, nessuna chiusura chiara.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Una presenza di gruppo forte inizia dalla direzione.\nQuando le persone conoscono obiettivo, percorso e risultato, si rilassano e avanzano con calma.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Nomina subito l'obiettivo",
      description: "Di' al gruppo perché questa conversazione conta.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Di' l'obiettivo in una frase.",
            "Usa parole semplici.",
            "Dillo vicino all'inizio.",
            "Verifica che le persone abbiano chiaro il focus.",
            "Torna all'obiettivo se la conversazione divaga.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un gruppo si concentra più in fretta quando le persone sanno perché stanno parlando.\nUn obiettivo semplice dà alla stanza un centro chiaro.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Poco chiaro:\n"Parliamo della timeline."\n\nChiaro:\n"L\'obiettivo di oggi è decidere la timeline definitiva."\n\nUn obiettivo chiaro dà al gruppo un centro chiaro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La stanza era più concentrata una volta chiarito l'obiettivo?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai dato al gruppo un centro chiaro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Lead a Meeting Effectively",
          url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
        },
      ],
    },
    {
      id: 2,
      title: "Mostra il percorso",
      description: "Di' alle persone come vi muoverete nella conversazione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nomina le 2 o 3 parti della conversazione.",
            "Tieni l'ordine semplice.",
            "Affronta una parte alla volta.",
            "Segnala quando passi alla parte successiva.",
            "Evita di saltare tra gli argomenti.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone seguono meglio quando conoscono l'ordine.\nUn percorso semplice riduce la confusione e rende il gruppo più calmo.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Invece di saltare di qua e di là, di\':\n"Prima rivediamo lo stato attuale.\nPoi guardiamo i problemi.\nInfine decidiamo i prossimi passi."\n\nUn percorso chiaro rende la conversazione più facile da seguire.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il gruppo ha seguito la conversazione più facilmente?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso la conversazione più facile da seguire.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How and Why to Write Meeting Agendas like a Pro",
          url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
        },
      ],
    },
    {
      id: 3,
      title: "Riporta l'attenzione",
      description:
        "Reindirizza con delicatezza quando il gruppo perde il focus.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota quando la conversazione divaga.",
            "Riconosci brevemente il punto.",
            "Ricollegalo all'obiettivo.",
            "Usa una voce calma.",
            "Prosegui con la decisione principale o il prossimo passo.",
          ],
        },
        {
          type: "bullets",
          title: "Frasi utili",
          items: [
            '"È importante. Prima torniamo alla decisione principale."',
            '"Buon punto. Finiamo questa parte, poi ci torniamo."',
            '"Concentriamoci un momento sulla decisione chiave."',
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le conversazioni di gruppo divagano per natura.\nUn reindirizzo calmo protegge l'attenzione del gruppo senza creare tensione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Il gruppo inizia a parlare di questioni secondarie.\nTu dici:\n"È importante. Prima torniamo alla decisione principale."\n\nRiconosci il punto, poi riporti la stanza al centro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Sei riuscito a reindirizzare senza creare tensione?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai protetto l'attenzione del gruppo.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Run an Effective Meeting 5 Tips",
          url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
        },
      ],
    },
    {
      id: 4,
      title: "Chiudi con il risultato",
      description: "Concludi con cosa è stato deciso o cosa succede dopo.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Riassumi il risultato.",
            "Di' la prossima mossa.",
            "Nomina il responsabile, se serve.",
            "Di' quando succederà, se serve.",
            "Chiudi in modo netto.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una conversazione di gruppo non è completa finché le persone non sanno cosa è cambiato.\nUna chiusura chiara significa che tutti escono con la stessa decisione e la stessa prossima mossa.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Chiusura poco chiara:\n"Ok, direi che per ora è tutto."\n\nChiusura chiara:\n"Quindi abbiamo concordato la timeline, e io invio la versione finale entro domani."\n\nIl gruppo esce sapendo cosa è stato deciso e cosa succede dopo.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Le persone sono uscite con una comprensione chiara del risultato?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai aiutato il gruppo a concludere con una direzione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently by Backing Up What You Say",
          url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
        },
      ],
    },
  ],
};
