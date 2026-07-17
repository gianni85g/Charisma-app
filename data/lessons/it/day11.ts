import { Lesson } from "../types";

/*
  Italian translation of day11. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Varietà vocale",
  description:
    "Usa piccole variazioni di voce per suonare più chiaro e coinvolgente.",
  estimatedDurationMinutes: 15,

  skillName: "Voce espressiva",
  identityFrame: "Una persona con una voce chiara, viva e calma.",

  content: "",

  identityShift:
    "Stai diventando una persona con una voce che ha vita.\nNon cerchi un effetto drammatico.\nUsi piccole variazioni con controllo.\nLa tua voce suona più chiara, più calda e più coinvolgente.",

  reflectionPrompts: [
    "Quale parte della mia voce era più viva oggi?",
    "Quando la mia voce è suonata piatta?",
    "Quale variazione mi è venuta più naturale?",
    "Domani mi concentrerò su: volume, tono, ritmo o enfasi.",
  ],

  videos: [
    {
      label: "How to Speak so that People Want to Listen [TED]",
      url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
    },
    {
      label: "Eliminating a Monotone Voice",
      url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
    },
    {
      label: "Know the Difference: Staccato vs. Legato",
      url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
    },
    {
      label: "How to Add Tone to Your Voice",
      url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Hai costruito una presenza calma. Ora inizia il modulo Espressione.\nOggi alleni la voce, così le persone sentono più energia, chiarezza e significato.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Una voce piatta può far sembrare deboli anche le idee forti.\nLe persone non sentono solo le tue parole. Sentono anche la tua energia.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Una voce forte non è rumorosa o drammatica. Cambia di proposito.\nPiccole variazioni di volume, tono, ritmo ed enfasi rendono la tua voce più viva.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Abbassa un po' la voce",
      description: "Usa un piccolo calo di volume per far risaltare un punto.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una frase chiave.",
            "Dilla al tuo volume normale.",
            "Ora dilla un po' più piano.",
            "Mantieni le parole chiare.",
            "Fai una pausa dopo la frase.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La maggior parte delle persone alza la voce quando qualcosa è importante. A volte funziona meglio il contrario.\nUn piccolo calo di volume fa ascoltare con più attenzione. Non diventare silenzioso, solo un po' più morbido.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Normale: questa è la parte che conta.\nPiù piano: questa è la parte che conta.\nLa versione più morbida può rendere il punto più concentrato.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La versione più morbida era più concentrata, senza diventare debole?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Più piano ha funzionato. L'attenzione è salita.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak so that People Want to Listen [TED]",
          url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
        },
      ],
    },
    {
      id: 2,
      title: "Cambia tono sulle parole chiave",
      description:
        "Usa piccole variazioni di tono, così la voce non suona piatta.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una frase.",
            "Scegli una parola importante.",
            "Cambia un po' il tono su quella parola.",
            "Dopo, torna alla tua voce normale.",
            "Ripeti con 2 frasi nuove.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Se la tua voce non cambia mai, anche le parole buone suonano piatte.\nUna piccola salita o discesa di tono dice alle persone cosa conta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Frase: voglio davvero che funzioni.\nProva a cambiare tono su davvero.\nPoi prova a cambiare tono su funzioni.\nNota come cambia il significato.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La frase suonava più naturale e meno piatta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una piccola variazione di tono, più espressione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eliminating a Monotone Voice",
          url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
        },
      ],
    },
    {
      id: 3,
      title: "Usa ritmo corto e ritmo fluido",
      description:
        "Ritmo corto per i punti chiave, ritmo fluido per le spiegazioni.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Di' un punto chiave a battute brevi.",
            "Fai piccole pause tra le parole.",
            "Poi di' una spiegazione in modo più fluido.",
            "Lascia che le parole si colleghino con naturalezza.",
            "Dilli uno dopo l'altra.",
            "Nota come ogni ritmo cambia la sensazione.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il ritmo cambia come le persone sentono il tuo messaggio.\nIl ritmo corto rende forte un punto chiave. Il ritmo fluido rende una spiegazione più facile da seguire.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Ritmo corto per i punti chiave:\nContano tre cose: chiarezza. Velocità. Focus.\n\nRitmo fluido per la spiegazione:\nIeri ho provato una cosa diversa, e ha funzionato meglio del previsto.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il ritmo corto ha reso il punto più forte?\nIl ritmo fluido ha reso la spiegazione più facile da seguire?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Due ritmi, due effetti diversi.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Know the Difference: Staccato vs. Legato",
          url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
        },
      ],
    },
    {
      id: 4,
      title: "Metti in risalto una parola",
      description: "Fai risaltare con chiarezza una parola importante.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una frase breve.",
            "Scegli la parola più importante.",
            "Fai una piccola pausa prima di quella parola.",
            "Dilla con un po' più di energia.",
            "Finisci il resto della frase normalmente.",
            "Ripeti con 2 frasi nuove.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Se ogni parola suona uguale, chi ascolta non sa cosa conta di più.\nUna parola in risalto rende il tuo messaggio più chiaro.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Frase: è stato un momento davvero importante per me.\nMetti in risalto importante.\n\nAltro esempio:\nQuell'idea ha fatto un'enorme differenza.\nMetti in risalto enorme o differenza.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La parola in risalto ha reso il messaggio più chiaro?\nIl resto della frase è rimasto calmo e naturale?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una parola in risalto ha detto cosa contava.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Add Tone to Your Voice",
          url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
        },
      ],
    },
    {
      id: 5,
      title: "Usalo quando parli oggi",
      description: "Usa la varietà vocale nelle conversazioni reali.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "In 3 conversazioni di oggi, scegline una",
          items: [
            "Abbassa un po' la voce su un punto importante.",
            "Cambia tono su una parola chiave.",
            "Usa il ritmo corto per un punto chiaro.",
            "Metti in risalto una parola importante.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Resta naturale. Non devi recitare.\nPiccole ripetizioni reali insegnano alla tua voce più in fretta di lunghe sessioni di pratica.",
        },
        {
          type: "callout",
          title: "Se ti sembra strano",
          text: "Fallo ancora più piccolo.\nL'espressione deve sembrare naturale, non drammatica.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Quale variazione di voce ti è venuta più naturale oggi?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La tua voce ha preso vita in una conversazione vera.",
          variant: "win",
        },
      ],
    },
  ],
};
