import { Lesson } from "../types";

/*
  Italian translation of day26. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day26: Lesson = {
  id: 26,
  day: 26,
  title: "Sii caldo e chiaro",
  description: "Sii gentile pur guidando con chiarezza.",
  estimatedDurationMinutes: 15,

  skillName: "Comunicazione calda e chiara",
  identityFrame: "Una persona calda, calma e chiara.",

  content: "",

  identityShift:
    "Stai diventando una persona con cui gli altri stanno bene e che seguono con fiducia.\nNon cerchi di controllare le persone.\nApri con calore.\nParli con chiarezza calma.\nDai una direzione senza durezza.\nQuesta è comunicazione calda e chiara.",

  reflectionPrompts: [
    "Quando ho bilanciato bene calore e chiarezza oggi?",
    "Sono stato troppo morbido o troppo duro?",
    "Ho riconosciuto prima di guidare?",
    "Domani mi concentrerò su: aprire con calore, guidare con chiarezza o mettere un confine calmo.",
  ],

  videos: [
    {
      label: "The Magic Combination of Warmth and Competence",
      url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
    },
    {
      label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
      url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
    },
    {
      label: "What It Really Means to Set Boundaries | Simon Sinek",
      url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
    },
    {
      label: "How to Command the Room with Presence",
      url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il calore aiuta le persone a rilassarsi.\nIl Giorno 25 hai parlato con convinzione calma. Oggi unisci calore e direzione.\nLe persone dovrebbero sentirsi rispettate e sapere cosa succede dopo.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Se sei solo caldo, le persone possono apprezzarti ma restare insicure.\nSe sei solo deciso, possono ascoltarti ma sentirsi tese. Ti servono entrambi.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Il calore apre il momento. La chiarezza gli dà una direzione.\nRiconosci prima, poi guida con chiarezza. Risulta calmo, gentile e forte.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Bilancia calore e chiarezza",
      description:
        "Usa segnali di calore e segnali di chiarezza nello stesso momento.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Fai questo ora: segnali di calore",
          items: [
            "Sguardo morbido",
            "Piccolo sorriso",
            "Postura aperta",
            "Ascolto calmo",
          ],
        },
        {
          type: "bullets",
          title: "Poi aggiungi: segnali di chiarezza",
          items: [
            "Corpo fermo",
            "Ritmo più lento",
            "Voce calma",
            "Prossimo passo chiaro",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone percepiscono in fretta due cose: se si sentono al sicuro con te e se possono fidarsi della tua direzione.\nCalore prima. Chiarezza dopo. Usa entrambi nello stesso momento.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Incontri un nuovo collega.\n\nLo guardi, fai un piccolo sorriso e dici:\n"Ciao, piacere di conoscerti."\n\nPoi, quando spieghi il piano, rallenti e dici:\n"Partiamo da questa parte."\n\nSi sente a proprio agio con te e ha chiaro cosa fare.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Quale lato ti viene più naturale adesso: calore o chiarezza?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Caldo e chiaro possono convivere.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Magic Combination of Warmth and Competence",
          url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
        },
      ],
    },
    {
      id: 2,
      title: "Inizia caldo, chiudi chiaro",
      description: "Apri con connessione, poi rendi chiara la direzione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Riconosci prima la persona o la preoccupazione.",
            "Ascolta senza interrompere.",
            "Di' il tuo punto con chiarezza.",
            "Dai un prossimo passo.",
            "Chiudi con una frase finale più lenta.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone rispondono meglio quando prima si sentono viste.\nUna volta che si sentono ascoltate, una direzione chiara arriva più facilmente.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un collega è preoccupato per la scadenza.\n\nDici:\n"Capisco perché ti sembra stressante."\n\nPoi aggiungi:\n"Teniamo il piano semplice e finiamo la prima parte oggi."\n\nLa persona si sente ascoltata, e il prossimo passo è chiaro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai riconosciuto prima di dare la direzione?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso il momento sicuro e chiaro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
          url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
        },
      ],
    },
    {
      id: 3,
      title: "Metti un confine calmo",
      description: "Metti un limite senza sembrare duro.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Riconosci brevemente il punto.",
            "Di' cosa deve succedere dopo.",
            "Tieni il tono stabile.",
            "Usa parole semplici.",
            "Evita di difenderti troppo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un confine non deve suonare freddo.\nCalmo, rispettoso e diretto protegge la conversazione senza creare tensione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'La discussione continua a uscire dal tema.\n\nDici:\n"Capisco il tuo punto. Prima chiudiamo questa decisione."\n\nResti calmo.\nIl gruppo torna al tema principale.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai messo il limite con chiarezza senza sembrare brusco o sulla difensiva?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai guidato il momento senza diventare duro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "What It Really Means to Set Boundaries | Simon Sinek",
          url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
        },
      ],
    },
    {
      id: 4,
      title: "Usa un'ancora visiva",
      description:
        "Usa la tua posizione per aiutare le persone a concentrarsi.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota quando la stanza ha bisogno di più concentrazione.",
            "Spostati in un punto chiaro se serve.",
            "Pianta i piedi.",
            "Ferma il corpo.",
            "Di' un punto chiaro.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il tuo corpo può segnalare quando è il momento di concentrarsi.\nNon devi dominare la stanza. Devi solo diventare fermo e chiaro.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Le persone iniziano a parlare sopra le altre.\n\nTu fai un piccolo passo avanti, ti fermi e dici:\n"Concentriamoci sul prossimo passo."\n\nLe persone ti guardano, e la stanza si calma.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua posizione fisica ha aiutato le persone a concentrarsi più in fretta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai usato il corpo per sostenere una direzione calma.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Command the Room with Presence",
          url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
        },
      ],
    },
  ],
};
