import { Lesson } from "../types";

/*
  Italian translation of day30. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day30: Lesson = {
  id: 30,
  day: 30,
  title: "Completa il Modulo 3: Connessione",
  description:
    "Concludi il percorso scegliendo il tuo stile, vedendo i tuoi progressi e mantenendo un'abilità nella vita di ogni giorno.",
  estimatedDurationMinutes: 15,

  skillName: "Integrazione dell'identità",
  identityFrame:
    "Una persona che porta calma, calore, chiarezza e influenza nella vita di ogni giorno.",

  content: "",

  identityShift:
    "Stai diventando una persona che non recita queste abilità.\nLe vivi.\nPorti calma nelle conversazioni.\nParli con più chiarezza.\nTi connetti con più calore.\nGuidi le persone con rispetto.\nQuesta è comunicazione integrata.",

  reflectionPrompts: [
    "Quale abilità ora mi viene più naturale?",
    "Che tipo di comunicatore sto diventando?",
    "Quale abilità continuerò a praticare dopo oggi?",
    "Quale momento quotidiano mi ricorderà di usarla?",
  ],

  videos: [
    {
      label: "How to Become Charismatic",
      url: "https://www.youtube.com/watch?v=a0LJGycCJak",
    },
    {
      label: "Every Type of Charisma Explained",
      url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
    },
    {
      label: "Build Your Personal Charisma",
      url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
    },
    {
      label: "Only 7% of Charisma Comes from Your Words",
      url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Questo è l'ultimo giorno del percorso.\nHai allenato presenza, espressione e connessione. Ora scegli ciò che ti rappresenta e lo porti nella vita di ogni giorno.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Le abilità svaniscono quando restano separate.\nSe la comunicazione sembra una lista di controllo, non durerà. L'obiettivo ora è rendere naturali le migliori abilità.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Ciò che continui a usare diventa parte di te.\nDai un nome al tuo stile, nota la tua crescita e scegli un focus quotidiano. È così che la pratica diventa identità.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Rivedi le tue abilità di connessione",
      description: "Guarda indietro e nota cosa è migliorato.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Datti un voto da 1 a 5, adesso",
          items: [
            "Ascolto empatico",
            "Lettura dei segnali sociali",
            "Rispecchiamento e calibrazione",
            "Stabilità emotiva",
            "Calore e chiarezza",
            "Confini calmi",
            "Dissenso rispettoso",
            "Guidare senza spingere",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Resti motivato quando vedi i tuoi progressi.\nDatti un voto onesto, nota la crescita e scegli un'abilità da continuare a costruire.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Ripensi a una conversazione recente.\n\nQualche settimana fa correvi e parlavi sopra le persone.\nOra noti che fai più pause, ascolti più a lungo e rispondi con più controllo.\n\nQuesto è un progresso reale, anche se hai ancora cose da migliorare.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Quale abilità di connessione ti viene più naturale ora rispetto a prima?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Quel progresso è reale, e l'hai costruito tu.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Become Charismatic",
          url: "https://www.youtube.com/watch?v=a0LJGycCJak",
        },
      ],
    },
    {
      id: 2,
      title: "Dai un nome al tuo stile di comunicazione",
      description: "Scegli parole che descrivono il tuo stile naturale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli 2 o 3 parole che senti vere per te.",
            "Usa parole semplici come calmo, caldo, chiaro, stabile, riflessivo o diretto.",
            "Completa questa frase: Il mio stile è...",
            "Dilla a voce alta una volta.",
            "Nota se le parole ti sembrano naturali.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Quando sai dare un nome al tuo stile, puoi usarlo di proposito.\nSmetti di copiare gli altri e inizi a fidarti di ciò che ti rappresenta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Scegli le parole calmo, chiaro e caldo.\n\nDici:\n"Il mio stile è calmo, chiaro e caldo."\n\nLa frase sembra semplice e vera.\nSuona come te, non come una recita.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Le parole del tuo stile ti sembrano vere e naturali?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Quelle parole ora sono tue.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Every Type of Charisma Explained",
          url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
        },
      ],
    },
    {
      id: 3,
      title: "Senti il tuo stile nel corpo",
      description: "Usa respiro e postura per rendere reale il tuo stile.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Siediti con la schiena dritta.",
            "Fai un'inspirazione lenta.",
            "Ripeti in silenzio le parole del tuo stile.",
            "Espira e ammorbidisci il corpo.",
            "Resta con quella sensazione per 1 minuto.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il corpo impara attraverso la ripetizione.\nQuando colleghi le parole del tuo stile a respiro e postura, l'identità inizia a sembrare naturale.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti siedi con la schiena dritta e inspiri lentamente.\n\nDici a te stesso:\n"Calmo. Chiaro. Caldo."\n\nMentre espiri, rilassi le spalle e ammorbidisci il viso.\nIl tuo corpo inizia a coincidere con le parole.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo corpo ha iniziato a sentirsi più in linea con le parole del tuo stile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Ora il tuo corpo conosce le parole.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Build Your Personal Charisma",
          url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
        },
      ],
    },
    {
      id: 4,
      title: "Scegli il tuo percorso a lungo termine",
      description:
        "Scegli un'abilità da continuare a praticare dopo il percorso.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un'abilità che ha ancora bisogno di pratica.",
            "Scegli un innesco quotidiano per quell'abilità.",
            "Tieni l'innesco semplice e specifico.",
            "Decidi quando rivedere i tuoi progressi.",
            "Scrivi il tuo piano in una frase.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Non devi continuare a lavorare su tutto in una volta.\nUn focus chiaro e un innesco semplice tengono vivo il percorso nella vita di ogni giorno.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Scegli di fare una pausa prima delle frasi importanti.\n\nIl tuo innesco è:\n"Prima di dire qualcosa di importante."\n\nIl tuo momento di revisione è:\n"Domenica prossima."\n\nOra hai un modo chiaro per continuare a migliorare dopo il Giorno 30.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai un'abilità chiara e un innesco chiaro da continuare a praticare?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai creato un percorso semplice per andare avanti.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Only 7% of Charisma Comes from Your Words",
          url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
        },
      ],
    },
  ],
};
