import { Lesson } from "../types";

/*
  Italian translation of day16. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Arriva al punto",
  description: "Rendi il tuo messaggio più facile da seguire.",
  estimatedDurationMinutes: 15,

  skillName: "Struttura chiara",
  identityFrame:
    "Una persona che parla chiaro e aiuta gli altri a capire in fretta.",

  content: "",

  identityShift:
    "Stai diventando una persona che parla con una direzione chiara.\nNon cerchi di sembrare formale.\nSai qual è il punto.\nLo dici in modo semplice.\nAiuti le persone a seguirti in fretta.\nQuesta è comunicazione chiara.",

  reflectionPrompts: [
    "Dove la struttura chiara ha reso il mio messaggio più facile da capire?",
    "Quando ho ancora divagato?",
    "Quale parte è stata più difficile: contesto, problema o raccomandazione?",
    "Domani mi concentrerò su: contesto, problema o prossimo passo.",
  ],

  videos: [
    {
      label: "How to Use SCR Communication Framework",
      url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
    },
    {
      label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
      url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
    },
    {
      label: "How to Write Email with Military Precision",
      url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
    },
    {
      label: "Concise Communication",
      url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "La chiarezza attrae.\nQuando parli chiaro, le persone si rilassano perché non devono faticare per capirti.\nOggi rendi il tuo punto più veloce e più facile da seguire.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Molte persone perdono efficacia prima di arrivare al punto.\nTroppo contesto nasconde il messaggio, e un punto nascosto fa sembrare più debole anche la sicurezza.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Non ti servono più parole. Ti serve un ordine più chiaro.\nContesto. Problema. Raccomandazione.\nBasta questo per la maggior parte dei messaggi.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa la formula CPR",
      description:
        "Di' il tuo messaggio in tre righe: Contesto, Problema, Raccomandazione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Contesto: di' cosa sta succedendo, in una riga.",
            "Problema: nomina la questione, in una riga.",
            "Raccomandazione: di' cosa dovrebbe succedere dopo, in una riga.",
            "Fermati quando il messaggio è chiaro.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La chiarezza nasce dall'ordine.\nQuando le persone sentono il contesto, la questione e il prossimo passo in quest'ordine, ti capiscono più in fretta.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: 'Prima:\n"Allora, ultimamente abbiamo avuto qualche ritardo e non sono sicuro, ma forse dovremmo rivedere come comunichiamo..."\n\nDopo:\n"Contesto: questa settimana abbiamo avuto ritardi.\nProblema: la comunicazione tra i team è lenta.\nRaccomandazione: aggiungiamo un breve punto giornaliero."\n\nStessa idea. Struttura chiara. Impatto più rapido.',
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo punto è arrivato più in fretta con la struttura in tre righe?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Tre righe hanno fatto il lavoro.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Use SCR Communication Framework",
          url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
        },
      ],
    },
    {
      id: 2,
      title: "Elimina il superfluo",
      description:
        "Togli le parole in più, così il punto è più facile da sentire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota quando inizi a spiegare troppo.",
            "Chiediti: qual è il vero punto?",
            "Dillo in una o due righe.",
            "Togli le parole riempitive.",
            "Fermati quando il messaggio è chiaro.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le parole in più nascondono il tuo vero punto.\nQuando togli ciò che a chi ascolta non serve, il messaggio risulta più nitido e più facile da gestire.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: 'Prima:\n"Pensavo che forse potremmo in qualche modo cambiare come gestiamo questa cosa perché ultimamente è un po\' lenta..."\n\nDopo:\n"Stiamo andando più lenti del previsto.\nSemplifichiamo il processo per velocizzarlo."\n\nTogli le parole in più. Tieni solo ciò che conta.',
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai tolto le parole che non aiutavano il messaggio?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Meno parole, punto più nitido.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
          url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
        },
      ],
    },
    {
      id: 3,
      title: "Metti il punto in cima ai messaggi scritti",
      description: "Metti il punto principale all'inizio.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scrivi il contesto in una riga.",
            "Scrivi il problema in una riga.",
            "Scrivi la raccomandazione o il prossimo passo in una riga.",
            "Aggiungi i dettagli solo dopo il punto principale.",
            "Togli tutto ciò che non serve.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone scorrono i messaggi in fretta.\nSe il punto è nascosto alla fine, può sfuggire. Mettilo prima, poi aggiungi i dettagli.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: 'Prima:\n"Ciao, una breve nota sul report. Stavo rivedendo le cose e ho notato che mancano ancora alcuni dati..."\n\nDopo:\n"Contesto: il report va consegnato domani.\nProblema: mancano i dati finali.\nRaccomandazione: inviali entro le 15:00 così lo completiamo."\n\nMetti il messaggio chiave per primo. I dettagli possono venire dopo.',
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo messaggio era facile da scorrere?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Il punto era in cima, dove deve stare.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Write Email with Military Precision",
          url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
        },
      ],
    },
    {
      id: 4,
      title: "Usa la CPR dal vivo",
      description: "Usa la struttura in tre righe in una conversazione reale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un momento di oggi in cui parlare chiaro.",
            "Di' il contesto in una riga.",
            "Di' il problema in una riga.",
            "Di' il prossimo passo in una riga.",
            "Poi fai una pausa e lascia rispondere l'altra persona.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La chiarezza conta di più quando le persone devono rispondere in fretta.\nUna struttura semplice aiuta gli altri a vedere la situazione, la questione e il prossimo passo.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: 'In conversazione:\n"Contesto: il cliente ha chiesto delle modifiche.\nProblema: nel piano attuale non abbiamo il tempo.\nRaccomandazione: spostiamo la scadenza di un giorno."\n\nBreve. Chiaro. Facile da gestire.',
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Le persone ti hanno capito più in fretta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Struttura chiara, dal vivo e sotto pressione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Concise Communication",
          url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
        },
      ],
    },
  ],
};
