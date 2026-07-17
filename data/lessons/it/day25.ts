import { Lesson } from "../types";

/*
  Italian translation of day25. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day25: Lesson = {
  id: 25,
  day: 25,
  title: "Parla con convinzione calma",
  description: "Di' cose che contano in modo semplice, onesto e stabile.",
  estimatedDurationMinutes: 15,

  skillName: "Parole che contano",
  identityFrame: "Una persona con parole oneste, chiare e stabili.",

  content: "",

  identityShift:
    "Stai diventando una persona con parole vere e stabili.\nNon cerchi di fare colpo.\nRallenti prima di dire qualcosa di importante.\nParli da una verità personale.\nTieni il significato semplice e chiaro.\nQuesta è convinzione calma.",

  reflectionPrompts: [
    "Quale frase è stata la più onesta oggi?",
    "Ho detto una cosa chiara o troppe cose?",
    "Ho lasciato posare la frase prima di spiegare altro?",
    "Domani mi concentrerò su: rallentare, parlare in prima persona o tenerlo breve.",
  ],

  videos: [
    {
      label: "How to Speak with Meaning [TED-Ed]",
      url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
    },
    {
      label: "Communication Skills - Deep Conversations",
      url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
    },
    {
      label: "Positive Communication with I Statement",
      url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
    },
    {
      label: "How to Speak with Conviction",
      url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il significato non viene dalle parole grandi.\nIl Giorno 24 hai imparato a restare stabile sotto pressione. Oggi dici qualcosa di vero con quella stessa stabilità.\nUna frase onesta, detta con calma, può essere più forte di una lunga spiegazione.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Quando le persone vogliono sembrare profonde, spesso dicono troppo.\nSpiegano troppo o si nascondono dietro parole vaghe, e il vero punto si perde.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Non devi sembrare profondo o drammatico. Devi sembrare vero.\nRallenta, prendi possesso della tua idea, di' una cosa chiara e lasciala posare.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Prepara il momento",
      description: "Rallenta il corpo prima di dire qualcosa di importante.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Prima del tuo punto chiave, fai un respiro lento.",
            "Inizia la prima frase un po' più lentamente del normale.",
            "Di' una frase chiara.",
            "Fai una pausa dopo la frase.",
            "Non correre a spiegare altro.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone ascoltano con più attenzione quando il tuo ritmo cambia di proposito.\nSe corri su una frase importante, può suonare nervosa. Un inizio calmo la rende più forte.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Il gruppo parla in fretta e salta tra le idee.\n\nTu fai un respiro lento.\n\n"Penso che stiamo rendendo questa cosa più difficile del necessario."\n\nPoi fai una pausa.\nL\'inizio più lento aiuta le persone a notare il tuo punto.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai rallentato prima della frase importante invece di correrci sopra?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso le tue parole più facili da notare.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Meaning [TED-Ed]",
          url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
        },
      ],
    },
    {
      id: 2,
      title: "Parti da ciò che è vero",
      description: "Comincia dalla tua idea reale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un'idea reale che sostieni.",
            "Inizia con una frase semplice come: quello che vedo è...",
            "Oppure: quello che per me conta qui è...",
            "Di' il tuo punto in un linguaggio semplice.",
            "Tienilo breve.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un discorso sincero inizia dal prenderne possesso.\nNon devi parlare per tutti. Devi solo parlare con chiarezza per te.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un amico ti chiede cosa pensi di un piano.\n\nInvece di:\n"Sì, va bene."\n\nDici:\n"Quello che per me conta è mantenerlo semplice. Preferirei non riempire troppo la giornata."\n\nLa tua risposta è più chiara e più facile da gestire.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Sei partito dalla tua idea reale invece di suonare vago o neutro?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso il tuo messaggio più onesto.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Communication Skills - Deep Conversations",
          url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
        },
      ],
    },
    {
      id: 3,
      title: "Usa la prima persona",
      description: "Prendi possesso del tuo punto di vista in modo diretto.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota quando stai per dire: tutti, ognuno o la gente.",
            "Sostituiscilo con: penso, sento, ho notato o ho bisogno.",
            "Di' la tua idea reale.",
            "Tieni la frase calma.",
            "Evita un linguaggio che dà la colpa.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le frasi in prima persona suonano più vere delle affermazioni generiche.\nTi aiutano a parlare con chiarezza senza dare la colpa o parlare per tutti, così la tua idea è più facile da credere.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Non capisci il prossimo passo in una riunione.\n\nInvece di:\n"Questo non ha senso."\n\nDici:\n"Non mi è chiaro il prossimo passo. Ho bisogno di qualche dettaglio in più."\n\nLa seconda versione è più diretta e utile.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai parlato dalla tua esperienza invece di nasconderti dietro un linguaggio generico?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Sei suonato più diretto e credibile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Positive Communication with I Statement",
          url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
        },
      ],
    },
    {
      id: 4,
      title: "Usa un'intuizione da 20 secondi",
      description: "Di' una cosa che conta in modo breve e chiaro.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un'idea, non tre.",
            "Dilla in una frase chiara.",
            "Aggiungi un breve esempio se serve.",
            "Fai una pausa dopo il punto.",
            "Fermati prima di spiegare troppo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un messaggio breve spesso è più forte di uno lungo.\nQuando dici troppe cose, chi ascolta perde il punto principale.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Il tuo gruppo sta complicando troppo una presentazione.\n\nDici:\n"Penso che dovremmo tenerla semplice. L\'ultima volta abbiamo usato meno punti e le persone ci hanno capiti più in fretta."\n\nPoi ti fermi.\nIl messaggio è breve, chiaro e facile da mettere in pratica.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai tenuto il messaggio su un'unica idea chiara?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso il tuo punto più forte tenendolo breve.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Conviction",
          url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
        },
      ],
    },
  ],
};
