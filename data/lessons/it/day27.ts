import { Lesson } from "../types";

/*
  Italian translation of day27. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day27: Lesson = {
  id: 27,
  day: 27,
  title: "Gestisci le interruzioni con calma",
  description: "Mantieni il tuo spazio senza diventare teso o brusco.",
  estimatedDurationMinutes: 15,

  skillName: "Confini calmi",
  identityFrame:
    "Una persona che resta calma, chiara e rispettosa quando viene interrotta.",

  content: "",

  identityShift:
    "Stai diventando una persona che protegge la propria voce con controllo calmo.\nNon cerchi di sopraffare le persone.\nTieni il tuo spazio con calma.\nMetti limiti senza tensione.\nRestituisci la parola con rispetto.\nQuesta è la forza dei confini calmi.",

  reflectionPrompts: [
    "Come ho risposto quando qualcuno mi ha interrotto oggi?",
    "Il mio tono è rimasto calmo e stabile?",
    "Ho finito il mio punto prima di restituire la parola?",
    "Domani mi concentrerò su: tenere il punto a voce, tenerlo con il corpo o restituire la parola con chiarezza.",
  ],

  videos: [
    {
      label: "How to Stop People from Interrupting You: Verbal Tips",
      url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
    },
    {
      label: "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
      url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
    },
    {
      label: "How to Deal with People Who Interrupted You",
      url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Chi comunica bene non lotta per lo spazio. Lo tiene con calma.\nIl Giorno 26 ti sei allenato a essere caldo e chiaro. Oggi usi quell'equilibrio quando qualcuno ti interrompe.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Quando vengono interrotte, molte persone o smettono di parlare o si mettono sulla difensiva.\nSe ti fermi troppo in fretta, il tuo messaggio scompare. Se reagisci in modo brusco, la conversazione si fa tesa.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Un confine rispettoso protegge la chiarezza.\nFai una pausa, tieni con calma il tuo posto, finisci il tuo punto, poi restituisci la parola.\nCosì restano intatti sia il tuo messaggio sia la relazione.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Tieni il punto a voce",
      description: "Ferma l'interruzione con una frase calma.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fai una breve pausa.",
            "Usa una frase breve per tenere il punto, tipo: un momento, fammi finire.",
            "Tieni il tono calmo.",
            "Finisci il tuo punto.",
            "Non accelerare e non suonare brusco.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una frase breve e calma protegge il tuo spazio di parola.\nNon stai zittendo la persona. Stai mostrando che il tuo punto non è ancora finito.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Stai spiegando la tua idea.\n\nQualcuno ti interrompe.\n\nDici:\n"Un momento. Fammi finire."\n\nPoi continui senza correre.\nIl tuo punto resta chiaro.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai fermato l'interruzione con una frase calma invece di reagire in fretta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai protetto il tuo punto senza creare conflitto.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Stop People from Interrupting You: Verbal Tips",
          url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
        },
      ],
    },
    {
      id: 2,
      title: "Tieni il punto con il corpo",
      description:
        "Usa un semplice segnale del corpo per sostenere il confine.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Alza un palmo aperto e rilassato.",
            "Tieni il viso calmo.",
            "Tieni le spalle rilassate.",
            "Finisci la frase lentamente.",
            "Abbassa la mano quando hai finito.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il tuo corpo può tenere la parola prima ancora che tu dica molto.\nUn palmo aperto e rilassato e una postura stabile segnalano che non hai finito. La chiave è il controllo calmo, non la forza.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Stai parlando e qualcuno inizia a parlarti sopra.\n\nAlzi un palmo aperto e rilassato, tieni la voce stabile e dici:\n"Solo un secondo."\n\nFinisci la frase.\nPoi abbassi la mano.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo corpo ti ha aiutato a tenere la parola senza sembrare aggressivo?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai usato un linguaggio del corpo calmo per sostenere le tue parole.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
          url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
        },
      ],
    },
    {
      id: 3,
      title: "Prometti il ritorno",
      description: "Mostra con chiarezza che l'altra persona sarà ascoltata.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Di' quando tornerai da lei.",
            "Finisci il tuo punto.",
            "Usa il suo nome se aiuta.",
            "Fai una pausa quando il tuo punto è completo.",
            "Invitala a intervenire con chiarezza.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone interrompono meno quando si fidano che avranno il loro turno.\nUna chiara promessa di tornare rende il confine rispettoso.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Un compagno interviene prima che tu abbia finito.\n\nDici:\n"Fammi finire questa parte, poi Maya, voglio la tua opinione."\n\nCompleti il tuo pensiero.\nPoi ti giri verso Maya e dici:\n"Prego."\n\nSi sente inclusa, e tu finisci comunque il tuo punto.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai reso chiaro che sarebbe stata ascoltata subito dopo?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai tenuto il tuo spazio mantenendo rispettosa l'interazione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
    {
      id: 4,
      title: "Metti una regola di gruppo",
      description: "Proteggi lo spazio di parola per tutti, non solo per te.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Aspetta una pausa naturale.",
            "Nomina la regola in modo semplice.",
            "Tieni il tono neutro.",
            "Applica la regola a tutti allo stesso modo.",
            "Torna alla discussione.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "A volte il confine migliore è per tutto il gruppo.\nUna semplice regola condivisa migliora la stanza senza dare la colpa a una persona.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Le persone continuano a interrompersi durante la discussione.\n\nDici:\n"Facciamo in modo che ognuno possa finire, poi rispondiamo."\n\nLa stanza si calma.\nLe persone iniziano ad aspettare di più prima di intervenire.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Nominare una regola semplice ha migliorato la dinamica della stanza?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai migliorato la conversazione invece di limitarti a reagire.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
  ],
};
