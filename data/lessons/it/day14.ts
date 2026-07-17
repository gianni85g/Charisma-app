import { Lesson } from "../types";

/*
  Italian translation of day14. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day14: Lesson = {
  id: 14,
  day: 14,
  title: "Tieni viva la conversazione",
  description: "Fai scorrere la conversazione in modo calmo e naturale.",
  estimatedDurationMinutes: 15,

  skillName: "Flusso di conversazione",
  identityFrame: "Una persona che rende la conversazione facile e naturale.",

  content: "",

  identityShift:
    "Stai diventando una persona che tiene viva la conversazione con naturalezza.\nNon cerchi di fare colpo.\nAscolti in cerca di spunti interessanti.\nCondividi in breve.\nRiparti con calma dopo un silenzio.\nQuesta è una conversazione calma e facile.",

  reflectionPrompts: [
    "Quale spunto ha creato la conversazione migliore oggi?",
    "Quando ho parlato troppo o fatto troppe domande?",
    "Quale frase mi ha aiutato a ripartire dopo un silenzio?",
    "Domani mi concentrerò su: spunti, eco, condividere o ripartire.",
  ],

  videos: [
    {
      label: "Conversational Threading",
      url: "https://www.youtube.com/shorts/UefHuE41N4w",
    },
    {
      label: "Master Labels, Mirrors & Questions - Chris Voss",
      url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
    },
    {
      label: "Conversation Flow",
      url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
    },
    {
      label: "If You Run Out of Things to Say, Play This Simple Game",
      url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Una buona conversazione sembra facile, non forzata.\nIl Giorno 13 hai allenato un linguaggio del corpo chiaro. Oggi alleni il flusso della conversazione.\nNon ti servono frasi perfette. Ti basta notare uno spunto e continuare da lì.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Molte persone si sforzano troppo in conversazione.\nTroppe domande, troppo parlare, o panico quando arriva il silenzio. Troppo sforzo rende la conversazione rigida.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La conversazione naturale segue gli spunti.\nAscolti, scegli un dettaglio e continui da lì.\nCommenti semplici, domande leggere e brevi condivisioni tengono vivo il flusso.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Segui uno spunto",
      description: "Scegli una parte di ciò che ha detto e continua da lì.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ascolta la sua frase.",
            "Nota 2 o 3 spunti possibili.",
            "Scegli uno spunto.",
            "Fai un commento breve.",
            "Fai una domanda leggera su quello.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La maggior parte delle frasi ti offre più di una direzione.\nScegliere un solo spunto tiene il flusso semplice e naturale invece che dispersivo.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti dicono:\n"Sono andata a fare un\'escursione nel weekend, ma ha iniziato a piovere."\n\nSpunti possibili:\nEscursione\nWeekend\nPioggia\n\nNe scegli uno:\n"Camminare sotto la pioggia in realtà sembra anche divertente. Dove sei andata?"\n\nUno spunto basta.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Scegliere un solo spunto ha reso più facile continuare la conversazione?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Uno spunto ha tenuto viva la conversazione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversational Threading",
          url: "https://www.youtube.com/shorts/UefHuE41N4w",
        },
      ],
    },
    {
      id: 2,
      title: "Fai eco a una parola chiave",
      description: "Ripeti una parola importante con interesse.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ascolta in cerca di una parola o un'idea importante.",
            "Ripeti 1-3 parole.",
            "Usa un tono curioso.",
            "Fai una pausa dopo l'eco.",
            "Lascia che continui.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "A volte una parola basta per far continuare a parlare qualcuno.\nQuando ripeti una parola chiave con interesse vero, l'altra persona spesso spiega di più.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti dicono:\n"Ho appena iniziato un nuovo lavoro la settimana scorsa."\n\nTu dici:\n"Un nuovo lavoro?"\n\nTi dicono:\n"In realtà è stato molto stressante."\n\nTu dici:\n"Molto stressante?"\n\nL\'eco aiuta a proseguire.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Dopo l'eco, l'altra persona ha detto di più in modo naturale?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Due parole, e ha continuato a parlare.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Master Labels, Mirrors & Questions - Chris Voss",
          url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
        },
      ],
    },
    {
      id: 3,
      title: "Condividi in breve",
      description:
        "Aggiungi qualcosa di tuo, poi riporta l'attenzione sull'altra persona.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Rispondi al suo argomento con un ricordo o un'opinione brevi.",
            "Tieni corta la tua condivisione.",
            "Evita di prenderti tutta la scena.",
            "Fai una domanda che riporta l'attenzione su di lei.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La conversazione è più piacevole quando entrambe le persone condividono.\nSolo domande sembra un'intervista. Parlare troppo a lungo sembra egocentrico.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Ti dicono:\n\"Ultimamente vado più spesso in palestra.\"\n\nTu dici:\n\"Bello, anch'io ho ripreso il mese scorso. Mi ci è voluto un po' per riabituarmi. Che tipo di allenamenti fai?\"\n\nCondividi un po', poi riporti la conversazione sull'altra persona.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua condivisione era equilibrata, non concentrata su di te?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una condivisione breve ha tenuto l'equilibrio.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversation Flow",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
        },
      ],
    },
    {
      id: 4,
      title: "Fai ripartire la conversazione",
      description: "Riparti con delicatezza quando cala il silenzio.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Accetta il silenzio per un momento.",
            "Nota l'ambiente o la situazione che condividete.",
            "Fai un'osservazione semplice.",
            "Collegala a una domanda leggera.",
            "Resta a tuo agio.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il silenzio è normale.\nNon devi riempire ogni momento di quiete. Un'osservazione semplice fa ripartire il flusso senza pressione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "La conversazione si ferma.\nTu non corri.\nTi guardi intorno e dici:\n\"Si sta davvero bene qui. C'eri già stato?\"\n\nUn'osservazione semplice dà alla conversazione un nuovo punto di partenza.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il silenzio è stato meno imbarazzante quando prima l'hai accettato?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Il silenzio è arrivato, e tu non ti sei agitato.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "If You Run Out of Things to Say, Play This Simple Game",
          url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
        },
      ],
    },
  ],
};
