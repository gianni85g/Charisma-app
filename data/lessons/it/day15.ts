import { Lesson } from "../types";

/*
  Italian translation of day15. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Condividi con onestà, resta in equilibrio",
  description: "Condividi piccole verità in modo calmo e naturale.",
  estimatedDurationMinutes: 15,

  skillName: "Connessione onesta",
  identityFrame: "Una persona che appare vera, calma e facile da avvicinare.",

  content: "",

  identityShift:
    "Stai diventando una persona che appare vera e avvicinabile.\nNon cerchi l'effetto drammatico.\nCondividi con onestà.\nSai quanto condividere.\nCostruisci fiducia senza esagerare con le confidenze.",

  reflectionPrompts: [
    "Quale piccola verità ho condiviso oggi?",
    "Ha creato più fiducia o più tensione?",
    "L'ho tenuta breve ed equilibrata?",
    "Domani mi concentrerò su: onestà, livello di condivisione o brevità.",
  ],

  videos: [
    {
      label: "The Science behind Dramatically Better Conversations [TEDx]",
      url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
    },
    {
      label: "Vulnerable Communication",
      url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
    },
    {
      label: "Top 5 Ways to Show Professional Vulnerability",
      url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
    },
    {
      label: "Vulnerability, Not Oversharing",
      url: "https://www.youtube.com/watch?v=e257BL851Uw",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "La connessione cresce quando le persone sentono qualcosa di vero da te.\nIl Giorno 14 hai tenuto viva la conversazione. Oggi aggiungi una connessione onesta.\nUna piccola verità, detta con calma, ti rende più facile da avvicinare.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Cercare di sembrare perfetti crea distanza. Condividere troppo e troppo in fretta risulta pesante.\nL'abilità sta nell'equilibrio.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Una piccola onestà costruisce fiducia.\nBasta una verità semplice: non pesante, non drammatica, solo vera.\nQuando è adatta al momento e alla relazione, le persone si sentono più al sicuro con te.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa un'onestà semplice",
      description:
        "Di' una cosa vera, tienila breve, poi continua con naturalezza.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una verità semplice su di te.",
            "Dilla con calma.",
            "Tienila breve.",
            "Non renderla pesante.",
            "Poi continua la conversazione con naturalezza.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una piccola onestà aiuta le persone a sentirsi più vicine a te.\nNon serve rivelare qualcosa di grande. Spesso basta una frase calma e vera.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Troppo pesante:\n"Prima delle presentazioni vado sempre nel panico e questo mi rovina tutto."\n\nMeglio:\n"Prima delle presentazioni ho un po\' di nervosismo, ma di solito passa appena inizio."\n\nLa seconda versione è onesta, ma comunque facile da ricevere.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "È stata onesta senza risultare troppo pesante?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una piccola verità vi ha avvicinato.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Science behind Dramatically Better Conversations [TEDx]",
          url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
        },
      ],
    },
    {
      id: 2,
      title: "Adatta il livello di condivisione",
      description:
        "Parti leggero. Vai più in profondità solo quando c'è la fiducia.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Con una persona nuova, condividi qualcosa di leggero.",
            "Con un collega, condividi una piccola emozione o uno sforzo.",
            "Con un'amicizia stretta, puoi condividere qualcosa di più personale.",
            "Nota se l'altra persona sembra a suo agio.",
            "Mantieni il livello giusto per la fiducia che c'è.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La fiducia si costruisce a passi.\nQuando la tua condivisione è in linea con la relazione, l'onestà sembra sicura invece che troppo intensa.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Troppo profondo, troppo presto:\n"In questo periodo mi sento davvero sommerso da tutto."\n\nMeglio in un contesto leggero:\n"È stata una settimana piena. Sto cercando di gestirla meglio."\n\nLa seconda versione è più adatta quando la fiducia è agli inizi.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua condivisione era adatta al livello di fiducia?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Vera, ma non troppo.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerable Communication",
          url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
        },
      ],
    },
    {
      id: 3,
      title: "Condividi la sfida e la risposta",
      description: "Racconta cosa è successo e cosa hai fatto dopo.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nomina l'emozione o la sfida.",
            "Dai un breve contesto.",
            "Di' cosa hai fatto dopo.",
            "Chiudi con il risultato o cosa hai imparato.",
            "Tienila breve.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Se condividi solo il problema, può risultare pesante.\nQuando condividi anche cosa hai fatto, la tua storia appare solida e stabile.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Solo il problema:\n"La settimana scorsa ero molto in ansia per gli esami."\n\nPiù solido:\n"La settimana scorsa ero abbastanza in ansia per gli esami, così ho fatto un piano di studio semplice e l\'ho seguito. Mi ha aiutato a sentire più controllo."\n\nLa seconda versione è onesta e stabile.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "È suonata solida invece che come una lamentela?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La tua storia è suonata onesta e stabile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Top 5 Ways to Show Professional Vulnerability",
          url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
        },
      ],
    },
    {
      id: 4,
      title: "Fermati prima di condividere",
      description:
        "Controlla il tuo motivo prima di dire qualcosa di personale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Prima di condividere, chiediti: perché lo sto dicendo?",
            "Se aiuta la connessione, continua.",
            "Se è solo per sfogarti, conservalo per uno spazio migliore.",
            "Tienilo breve e adatto al contesto.",
            "Dopo aver condiviso, fai una domanda all'altra persona.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Non ogni pensiero va condiviso sul momento.\nUna breve pausa ti aiuta a scegliere un'onestà che costruisce connessione, non pressione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Primo impulso:\n"Ultimamente mi sento davvero sommerso da tutto..."\n\nFermati e chiediti perché.\nSe è solo per sfogarti, conservalo per la persona o il momento giusti.\nSe aiuta la connessione, di\':\n"È stata una settimana piena. Sto cercando di gestirla meglio."',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La pausa ti ha aiutato a restare in equilibrio e con le idee chiare?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai condiviso per scelta, non per pressione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerability, Not Oversharing",
          url: "https://www.youtube.com/watch?v=e257BL851Uw",
        },
      ],
    },
  ],
};
