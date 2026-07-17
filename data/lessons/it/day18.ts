import { Lesson } from "../types";

/*
  Italian translation of day18. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Parla in modo chiaro e credibile",
  description:
    "Usa un linguaggio specifico ed equilibrato di cui le persone possano fidarsi.",
  estimatedDurationMinutes: 15,

  skillName: "Linguaggio credibile",
  identityFrame: "Una persona con parole chiare, solide e credibili.",

  content: "",

  identityShift:
    "Stai diventando una persona con parole solide.\nNon cerchi di fare colpo.\nParli con dettagli concreti.\nSuoni equilibrato, non drammatico.\nRendi chiara la prossima mossa.\nQuesta è comunicazione chiara e affidabile.",

  reflectionPrompts: [
    "Quale parola vaga ho sostituito oggi?",
    "Ho nominato un rischio con calma?",
    "Ho reso chiaro il prossimo passo?",
    "Domani mi concentrerò su: dettagli concreti, equilibrio o prossimi passi.",
  ],

  videos: [
    {
      label: "How I learned to Speak with more Clarity",
      url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
    },
    {
      label: "How to Speak Clearly and Confidently with Logical Main Points",
      url: "https://www.youtube.com/watch?v=JlQX916AeXY",
    },
    {
      label: "How to Communicate Clearly and Confidently with Plain Language",
      url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
    },
    {
      label:
        "How to Communicate Clearly and Confidently Using Concise Sentences",
      url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il linguaggio specifico costruisce fiducia.\nIl Giorno 17 hai reso più chiare le storie. Oggi rendi più credibile la comunicazione di ogni giorno.\nQuando le persone riescono a immaginare cosa intendi, si fidano di più delle tue parole.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Le parole vaghe creano dubbi.\nVendere troppo suona rischioso, il linguaggio astratto suona debole. Se le persone non riescono a immaginarlo, forse non ci crederanno.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Chiarezza ed equilibrio creano credibilità.\nSii specifico. Nomina il rischio con calma. Dai il prossimo passo.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Sostituisci le parole vaghe",
      description: "Scambia le parole generiche con parole specifiche.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota una frase vaga.",
            "Chiediti: cosa intendo esattamente?",
            "Sostituiscila con un nome, un numero, una data o un'azione specifici.",
            "Ripetila con chiarezza.",
            "Togli le parole in più che indeboliscono il punto.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le parole vaghe costringono le persone a faticare per capirti.\nQuando le persone riescono a immaginare il punto, ci credono più in fretta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Vago:\n"Dovremmo sistemarlo presto."\n\nChiaro:\n"Sistemiamolo entro domani mattina."\n\nVago:\n"Migliorare il processo."\n\nChiaro:\n"Riduciamo il modulo da 5 passaggi a 3."\n\nLe parole specifiche sono più facili da immaginare e da credere.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il messaggio era più facile da immaginare dopo averlo reso specifico?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso le tue parole più chiare e più forti.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How I learned to Speak with more Clarity",
          url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
        },
      ],
    },
    {
      id: 2,
      title: "Usa prova, rischio, prossimo passo",
      description: "Bilancia ottimismo e realismo.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Dai una prova.",
            "Nomina un rischio.",
            "Proponi un prossimo passo.",
            "Tieni breve ogni parte.",
            "Usa un linguaggio calmo e fattuale.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un messaggio credibile ha bisogno di equilibrio.\nSolo positivo suona come una vendita. Solo problemi sembra un vicolo cieco. Prova, rischio e prossimo passo creano fiducia.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Prova:\n"Il nuovo processo ha ridotto i ritardi la settimana scorsa."\n\nRischio:\n"C\'è ancora il rischio di confusione durante la transizione."\n\nProssimo passo:\n"Testiamolo prima con un solo team."\n\nSuona equilibrato, non troppo sicuro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo messaggio suonava equilibrato invece che troppo sicuro?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "L'equilibrio suona credibile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently with Logical Main Points",
          url: "https://www.youtube.com/watch?v=JlQX916AeXY",
        },
      ],
    },
    {
      id: 3,
      title: "Nomina il rischio con calma",
      description: "Nomina i lati negativi senza drammi.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nomina il lato negativo con calma.",
            "Evita di dare la colpa a una persona.",
            "Usa un linguaggio fattuale.",
            "Tieni il tono stabile.",
            "Vai verso il prossimo passo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone credibili non nascondono i rischi.\nLi nominano con calma, così suonano realistiche invece che drammatiche.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Con colpa:\n"Questo è un problema perché il team non ha consegnato in tempo."\n\nCon calma:\n"Abbiamo una questione di tempi, e dobbiamo bilanciare velocità e qualità."\n\nUn linguaggio calmo tiene stabile la conversazione.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Le tue parole hanno reso la conversazione più calma e utile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Parole stabili, stanza stabile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently with Plain Language",
          url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
        },
      ],
    },
    {
      id: 4,
      title: "Rendi chiaro il prossimo passo",
      description: "Chiudi con un'azione chiara.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Di' l'azione.",
            "Di' chi la farà.",
            "Di' quando dovrebbe succedere.",
            "Tienila in una frase chiara.",
            "Controlla che la prossima mossa sia ovvia.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una buona comunicazione crea movimento.\nQuando le persone conoscono l'azione, il responsabile e i tempi, il messaggio è facile da mettere in pratica.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Poco chiaro:\n"Portiamo avanti questa cosa presto."\n\nChiaro:\n"Invio la bozza oggi, e tu puoi rivederla entro domani pomeriggio."\n\nUn prossimo passo chiaro rende l\'azione più facile.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Tutti vedevano con chiarezza la prossima mossa?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso l'azione più facile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently Using Concise Sentences",
          url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
        },
      ],
    },
  ],
};
