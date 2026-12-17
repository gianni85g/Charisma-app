import { Lesson } from "../types";

/*
  Italian translation of day20. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day20: Lesson = {
  id: 20,
  day: 20,
  title: "Completa il Modulo 2: Espressione",
  description:
    "Rivedi i tuoi strumenti espressivi e combinali nelle situazioni reali.",
  estimatedDurationMinutes: 15,

  skillName: "Integrazione espressiva",
  identityFrame:
    "Una persona che usa voce, struttura e linguaggio del corpo con naturalezza nelle situazioni reali.",

  content: "",

  identityShift:
    "Stai diventando una persona che comunica con controllo calmo.\nNon cerchi di usare tutto insieme.\nUsi i tuoi punti di forza con naturalezza.\nMigliori i punti deboli passo dopo passo.\nResti composta sotto pressione.\nQuesta è espressione integrata.",

  reflectionPrompts: [
    "Quale abilità espressiva mi ha aiutato di più oggi?",
    "Quale abilità è sparita sotto pressione?",
    "Ho combinato un punto di forza con un'abilità più debole?",
    "Domani mi concentrerò su uno strumento che voglio rendere più solido.",
  ],

  videos: [
    {
      label: "9 Habits for Clearer Speaking",
      url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
    },
    {
      label: "The 110 Techniques of Communication and Public Speaking | TEDx",
      url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
    },
    {
      label: "How to Speak with Confidence 6 Tips",
      url: "https://www.youtube.com/watch?v=tt6kECewfIU",
    },
    {
      label: "5 Speaking Traps that Make Smart People Look Insecure",
      url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Hai allenato gli strumenti fondamentali dell'espressione.\nVoce, pause, gesti, flusso, struttura, storie, linguaggio credibile, chiarezza di gruppo.\nOggi li unisci nelle situazioni reali.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "È più facile allenare un'abilità da sola che usarla in una conversazione reale.\nSotto pressione tornano le vecchie abitudini. Puoi correre, spiegare troppo o dimenticare le pause.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La vera espressione è integrazione.\nUsa un punto di forza. Aggiungi un'abilità più debole. Resta naturale.\nCosì l'espressione diventa affidabile.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Rivedi le tue abilità espressive",
      description: "Guarda cosa è solido e cosa svanisce sotto pressione.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Datti un voto da 1 a 5, adesso",
          items: [
            "Varietà vocale",
            "Pause e discorso pulito",
            "Linguaggio del corpo chiaro",
            "Flusso di conversazione",
            "Connessione onesta",
            "Struttura chiara",
            "Storie brevi",
            "Linguaggio credibile",
            "Chiarezza di gruppo",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La revisione mostra il tuo livello reale.\nAlcune abilità ora sono naturali, altre spariscono sotto pressione. È normale. Scegli un punto di forza e un'abilità più debole.",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Quale abilità è la più solida? Quale sparisce sotto pressione?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Ora conosci i tuoi punti forti e deboli.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "9 Habits for Clearer Speaking",
          url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
        },
      ],
    },
    {
      id: 2,
      title: "Combina un punto di forza e uno debole",
      description: "Usa due abilità insieme in una conversazione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un'abilità espressiva che senti solida.",
            "Scegli un'abilità più debole che vuoi migliorare.",
            "Usale entrambe in una conversazione a bassa pressione.",
            "Tieni piccola l'abilità più debole.",
            "Resta naturale.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Cercare di usare ogni abilità in una volta crea sovraccarico.\nIl tuo punto di forza ti dà stabilità mentre l'abilità più debole migliora.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Abilità forte: struttura chiara.\nAbilità più debole: le pause.\n\nEsponi il tuo punto con chiarezza e aggiungi una breve pausa prima della frase chiave.\n\nUn'abilità forte aiuta a sostenere una più debole.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "L'abilità forte ha reso più facile usare quella più debole?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Due abilità hanno lavorato come una.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The 110 Techniques of Communication and Public Speaking | TEDx",
          url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
        },
      ],
    },
    {
      id: 3,
      title: "Resta chiaro davanti alle obiezioni",
      description:
        "Mantieni calma e struttura quando ti mettono in discussione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fai una pausa di un secondo.",
            "Tieni il corpo aperto.",
            "Riconosci brevemente la preoccupazione.",
            "Torna al tuo punto con chiarezza.",
            "Chiudi con un prossimo passo calmo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "L'espressione si mette alla prova quando qualcuno obietta.\nUna pausa, un corpo aperto e una struttura chiara ti tengono composta invece che sulla difensiva.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Qualcuno dice:\n"Non credo che questi tempi funzionino."\n\nTu fai una pausa e dici:\n"Capisco la preoccupazione sui tempi. Ha senso. Penso comunque che dovremmo procedere e correggere se serve."\n\nResti in calma, ma resti chiaro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Sei riuscito a restare calmo e chiaro allo stesso tempo?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "È arrivata l'obiezione, e tu sei rimasto chiaro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Speaking Traps that Make Smart People Look Insecure",
          url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
        },
      ],
    },
    {
      id: 4,
      title: "Scegli un'abilità per la prossima settimana",
      description: "Concentrati su un'abilità per migliorare più in fretta.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli l'abilità espressiva con il voto più basso.",
            "Scrivi un semplice piano se-allora.",
            "Tieni il piano piccolo.",
            "Usalo domani in una situazione reale.",
            "Dopo, rivedi com'è andata.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Cercare di migliorare tutto insieme crea sovraccarico.\nUn'abilità focus dà al cervello un bersaglio chiaro. Un focus piccolo crea progressi costanti.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Piano se-allora:\n"Se inizio a parlare troppo in fretta, allora faccio una pausa prima della frase successiva."\n\nAltro esempio:\n"Se espongo un punto, allora uso contesto, problema e prossimo passo."\n\nUn focus chiaro ti aiuta a migliorare più in fretta.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo focus è semplice e realistico?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Un piccolo piano batte dieci obiettivi vaghi.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Confidence 6 Tips",
          url: "https://www.youtube.com/watch?v=tt6kECewfIU",
        },
      ],
    },
  ],
};
