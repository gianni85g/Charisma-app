import { Lesson } from "../types";

/*
  Italian translation of day28. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day28: Lesson = {
  id: 28,
  day: 28,
  title: "Dissentire con rispetto",
  description: "Dissenti con chiarezza senza rovinare la connessione.",
  estimatedDurationMinutes: 15,

  skillName: "Dissenso costruttivo",
  identityFrame:
    "Una persona che resta calma, equa e chiara durante il dissenso.",

  content: "",

  identityShift:
    "Stai diventando una persona che resta calma durante il dissenso.\nNon cerchi di vincere con la forza.\nPrima trovi ciò che è valido.\nMetti in discussione le idee in modo equo.\nPorti la conversazione verso l'apprendimento.\nQuesto è dissenso rispettoso.",

  reflectionPrompts: [
    "Quale punto valido ho riconosciuto per primo oggi?",
    "L'altra persona sembrava meno sulla difensiva?",
    "Ho messo in discussione l'idea senza attaccare la persona?",
    "Domani mi concentrerò su: trovare il valido, riformulare in modo equo o testare le idee.",
  ],

  videos: [
    {
      label: "How to Argue Less and Communicate Better",
      url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
    },
    {
      label: "The Steel Man Technique: a Smarter Way to Argue",
      url: "https://www.youtube.com/shorts/Rbz83m4pguY",
    },
    {
      label: "How to Disagree Respectfully and Assertively",
      url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il dissenso non deve diventare attrito.\nIl Giorno 27 ti sei allenato a tenere il tuo spazio con calma. Oggi dissenti senza rovinare la connessione.\nGestito bene, il dissenso costruisce rispetto.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "La maggior parte dei dissensi diventa difensiva troppo in fretta.\nLe persone si sentono corrette o attaccate, e la conversazione si trasforma in una lotta su chi ha ragione.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Il dissenso rispettoso inizia dall'equità.\nRiconosci ciò che ha senso. Riformula la sua idea con chiarezza. Poi aggiungi la tua preoccupazione.\nChi prima si sente capito è più aperto alla tua idea.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Trova il valido",
      description: "Nomina ciò che è valido prima di dissentire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ascolta fino in fondo.",
            "Chiediti: cosa ha senso nella sua idea?",
            "Nomina quella parte a voce.",
            "Fai una breve pausa.",
            "Poi aggiungi con calma la tua preoccupazione.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone si rilassano quando si sentono capite.\nNominare prima ciò che è valido abbassa la difensività prima che tu esprima la tua preoccupazione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un collega propone di saltare un passaggio per andare più in fretta.\n\nDici:\n"Capisco perché farebbe risparmiare tempo."\n\nPoi aggiungi:\n"La mia preoccupazione è che potremmo perderci qualcosa di importante."\n\nSi sente ascoltato prima che tu dissenta.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai nominato una parte valida prima di dissentire?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai abbassato la difensività prima di dare la tua idea.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Argue Less and Communicate Better",
          url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
        },
      ],
    },
    {
      id: 2,
      title: "Riformula la sua idea in modo equo",
      description:
        "Mostra di aver capito prima di aggiungere la tua preoccupazione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Riassumi la sua idea in modo equo.",
            "Chiedi: ho capito bene?",
            "Nomina una parte con cui sei d'accordo.",
            "Aggiungi la tua preoccupazione in una frase calma.",
            "Tieni il tono stabile.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "L'equità costruisce fiducia.\nQuando rappresenti la sua idea con precisione, il tuo dissenso sembra ragionato invece che reattivo.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un compagno vuole semplificare il progetto per finire prima.\n\nDici:\n"Quindi la tua idea è tagliare una sezione per finire in tempo. È così?"\n\nDice di sì.\n\nAggiungi:\n"Sono d\'accordo che il tempo conta. La mia preoccupazione è che potremmo lasciare fuori qualcosa di importante."\n\nOra il dissenso è equo e chiaro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai riformulato la sua idea in un modo che lei accetterebbe?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai dissentito in modo equo invece di reagire troppo in fretta.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Steel Man Technique: a Smarter Way to Argue",
          url: "https://www.youtube.com/shorts/Rbz83m4pguY",
        },
      ],
    },
    {
      id: 3,
      title: "Definisci un piccolo test",
      description: "Passa dalle opinioni a un semplice esperimento.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nomina il dissenso con chiarezza.",
            "Proponi un test a basso rischio.",
            "Scegli una cosa da misurare.",
            "Fissa un breve intervallo di tempo.",
            "Concordate cosa rivedere dopo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un piccolo test riduce la tensione.\nInvece di discutere su chi ha ragione, guardate cosa succede. Il dissenso diventa una risoluzione condivisa dei problemi.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Tu e il tuo collega non siete d'accordo su un nuovo flusso di lavoro.\n\nDici:\n\"Proviamo il tuo metodo per una settimana e teniamo traccia di quanto tempo richiede.\"\n\nOra la conversazione passa dall'opinione alla risoluzione dei problemi.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La conversazione è passata dalla discussione al test?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai trasformato il dissenso in un esperimento condiviso.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Disagree Respectfully and Assertively",
          url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
        },
      ],
    },
    {
      id: 4,
      title: "Invita la sua risposta",
      description: "Chiedi il suo contributo sul prossimo passo.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Chiedi cosa cambierebbe.",
            "Ascolta senza difenderti.",
            "Usa una parte del suo contributo se aiuta.",
            "Rifinite il piano insieme.",
            "Confermate il prossimo passo condiviso.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone sostengono di più i piani quando aiutano a costruirli.\nL'obiettivo non è controllare il risultato. È trovare insieme un passo migliore.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Dopo aver proposto un test di una settimana, dici:\n"Cosa cambieresti per rendere questo test equo?"\n\nPropone un aggiustamento.\n\nConcordate insieme la versione finale.\nOra il piano appartiene a entrambi.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai invitato il suo contributo invece di cercare di controllare il risultato?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Ora il piano appartiene a entrambi.",
          variant: "win",
        },
      ],
    },
  ],
};
