import { Lesson } from "../types";

/*
  Italian translation of day22. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Nota i segnali sociali",
  description: "Nota ciò che le persone mostrano oltre le parole.",
  estimatedDurationMinutes: 15,

  skillName: "Leggere la stanza",
  identityFrame:
    "Una persona che nota tono, linguaggio del corpo e cambiamenti emotivi con cura.",

  content: "",

  identityShift:
    "Stai diventando una persona che vede l'interazione nel suo insieme.\nNon cerchi di analizzare troppo le persone.\nNoti i cambiamenti in fretta.\nLeggi la stanza con cura.\nRispondi a ciò che c'è davvero.\nQuesta è consapevolezza sociale.",

  reflectionPrompts: [
    "Quale discordanza ho notato oggi?",
    "Com'era la stanza: calda, neutra o tesa?",
    "Ho risposto con delicatezza invece di dare per scontato?",
    "Domani mi concentrerò su: tono, postura o discordanza.",
  ],

  videos: [
    {
      label: "How to Read Anyone Instantly",
      url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
    },
    {
      label: "Social Cues: Definition and Examples",
      url: "https://www.youtube.com/watch?v=v1p2waysAcA",
    },
    {
      label: "How to Read People: Decode 7 Body Language Cues",
      url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
    },
    {
      label: "Reflective Listening Skills",
      url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Le persone raramente comunicano solo con le parole.\nIl Giorno 21 hai ascoltato le emozioni. Oggi noti i segnali intorno alle parole: tono, linguaggio del corpo e cambiamenti emotivi.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Se senti solo le parole, puoi perdere il messaggio completo.\nUna persona può dire che va tutto bene mentre il tono o la postura mostrano qualcosa di diverso.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La comunicazione ha strati. Parole. Tono. Corpo.\nQuando coincidono, il messaggio è chiaro. Quando non coincidono, rallenta e osserva con delicatezza.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Leggi i tre strati",
      description: "Guarda parole, tono e corpo insieme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ascolta cosa dice.",
            "Nota come lo dice.",
            "Osserva cosa mostra il suo corpo.",
            "Chiediti se gli strati coincidono.",
            "Rispondi con calma se qualcosa non torna.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le parole sono solo una parte della comunicazione.\nTono e corpo mostrano agio, esitazione, stress o apertura. I tre strati insieme ti dicono di più.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti dicono:\n"Sì, va bene."\n\nTu noti:\nTono piatto. Spalle contratte. Poco contatto visivo.\n\nPensi:\n"Le parole suonano ok, ma forse qualcosa non torna."\n\nLeggi tutti e tre gli strati prima di rispondere.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Parole, tono e corpo coincidevano?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai colto ciò che le parole non dicevano.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read Anyone Instantly",
          url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
        },
      ],
    },
    {
      id: 2,
      title: "Leggi la temperatura sociale",
      description: "Percepisci l'energia emotiva della stanza.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fermati un attimo prima di unirti.",
            "Chiediti: l'atmosfera è calda, neutra o tesa?",
            "Nota i visi, il volume e le posture.",
            "Adatta la tua energia al momento.",
            "Entra con calma.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Ogni stanza ha un tono emotivo.\nQuando noti la temperatura sociale, puoi entrare con l'energia giusta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Entri in una stanza.\nLe persone sono silenziose. I visi sembrano seri. Nessuno scherza.\n\nNon entri con un'energia rumorosa.\nInizi in modo calmo e misurato.\n\nLeggere la stanza ti aiuta a entrare in modo più fluido.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Leggere la stanza ti ha aiutato a entrare in modo più fluido?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai letto la stanza prima di parlare.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Social Cues: Definition and Examples",
          url: "https://www.youtube.com/watch?v=v1p2waysAcA",
        },
      ],
    },
    {
      id: 3,
      title: "Individua una discordanza",
      description: "Nota quando parole e segnali non sono allineati.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fai attenzione alle risposte in ritardo.",
            "Nota energia bassa con parole positive.",
            "Nota tensione durante un consenso.",
            "Chiediti cosa potrebbe esserci sotto.",
            "Resta nella curiosità, non nella certezza.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "A volte le parole dicono una cosa, ma il tono o il corpo ne dicono un'altra.\nUna discordanza non ti dice esattamente cosa prova la persona. Ti dice solo di rallentare e osservare di più.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti dicono:\n"Certo, posso farlo."\n\nMa tu noti:\nPrima una pausa. Mascella contratta. Energia bassa.\n\nLe parole dicono sì.\nIl corpo forse mostra esitazione.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai notato una discordanza senza saltare alle conclusioni?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai colto l'esitazione senza giudicarla.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read People: Decode 7 Body Language Cues",
          url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
        },
      ],
    },
    {
      id: 4,
      title: "Rispondi con delicatezza",
      description: "Riconosci ciò che noti, senza pressione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Usa un linguaggio morbido.",
            "Nomina con leggerezza ciò che noti.",
            "Lascia spazio alla possibilità di sbagliarti.",
            "Chiedi se vuole parlarne.",
            "Accetta la sua risposta.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Notare un segnale serve solo se la tua risposta trasmette sicurezza.\nUn linguaggio delicato invita all'onestà senza fare pressione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Noti che sembra in dubbio.\nDici:\n"Mi sembri un po\' in dubbio. Vuoi parlarne?"\n\nOppure:\n"Magari mi sbaglio, ma questa cosa sembra un po\' frustrante."\n\nNoti con delicatezza. Lasci spazio.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua risposta è stata delicata invece che pressante?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Notare con delicatezza ha guadagnato un po' più di fiducia.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Reflective Listening Skills",
          url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
        },
      ],
    },
  ],
};
