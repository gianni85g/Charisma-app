import { Lesson } from "../types";

/*
  Italian translation of day21. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day21: Lesson = {
  id: 21,
  day: 21,
  title: "Ascolta le emozioni",
  description: "Senti l'emozione sotto le parole.",
  estimatedDurationMinutes: 15,

  skillName: "Ciclo di empatia",
  identityFrame:
    "Una persona che fa sentire gli altri ascoltati, capiti e al sicuro.",

  content: "",

  identityShift:
    "Stai diventando una persona che ascolta le emozioni, non solo i fatti.\nNon cerchi di aggiustare le persone.\nNoti l'emozione.\nRifletti con cura.\nInviti a condividere di più.\nQuesto è ascolto empatico.",

  reflectionPrompts: [
    "Quale emozione ho notato più chiaramente oggi?",
    "Come ha cambiato la conversazione il mio riflettere?",
    "Ho ascoltato senza correre a dare soluzioni?",
    "Domani mi concentrerò su: emozione, pausa o domande aperte.",
  ],

  videos: [
    {
      label: "Active Empathy",
      url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
    },
    {
      label: "Empathetic Listening Skills",
      url: "https://www.youtube.com/watch?v=lO1gpzakbik",
    },
    {
      label: "Presenting Body Language - Listening Tips",
      url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
    },
    {
      label: "6 Reflective Listening Skills Combined - Chris Voss",
      url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "La connessione inizia da come ascolti.\nIl Giorno 20 hai completato Espressione. Ora inizia il modulo Connessione.\nOggi ascolti non solo le parole, ma anche l'emozione che c'è sotto.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Molte persone ascoltano i fatti ma perdono l'emozione.\nPreparano la risposta o offrono consigli troppo in fretta. Quando le emozioni sfuggono, la fiducia resta in superficie.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Le persone si aprono quando si sentono capite.\nNon devi aggiustarle. Nota, rifletti con delicatezza e fai una domanda aperta.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Nota l'emozione",
      description: "Ascolta il sentire, non solo il contenuto.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ascolta le sue parole.",
            "Osserva tono, ritmo e tensione del viso.",
            "Nota sospiri, pause o energia bassa.",
            "Chiediti: cosa potrebbe provare?",
            "Non rispondere ancora. Prima nota e basta.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone non comunicano solo con le parole.\nTono, ritmo ed energia mostrano l'emozione sotto la superficie. Non dare nulla per certo, limitati a notare.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti dicono:\n"È stata una settimana lunga."\n\nTu noti:\nVoce lenta. Piccolo sospiro. Spalle che scendono.\n\nPensi:\n"Forse c\'è stanchezza o un senso di sovraccarico."\n\nNon reagisci ancora. Prima noti l\'emozione.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Hai notato qualcosa oltre le parole?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai visto l'emozione prima delle parole.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
        },
      ],
    },
    {
      id: 2,
      title: "Rifletti, poi fai una domanda aperta",
      description: "Rifletti ciò che prova, poi fai una domanda aperta.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Lascia che finisca.",
            "Fai una pausa di un respiro.",
            "Rifletti ciò che potrebbe provare o intendere.",
            "Fai una domanda aperta.",
            "Resta con l'attenzione su di lei.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una riflessione semplice aiuta le persone a sentirsi capite.\nPoi una domanda aperta dà loro spazio per dire di più.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti dicono:\n"Ultimamente tutto mi sembra troppo."\n\nTu dici:\n"Sembra un periodo davvero pesante."\n\nPoi chiedi:\n"Cosa ti sta prendendo più energia?"\n\nUna riflessione breve. Una domanda aperta semplice.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Dopo la tua riflessione, l'altra persona ha detto di più?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Si è sentita ascoltata, e ha detto di più.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empathetic Listening Skills",
          url: "https://www.youtube.com/watch?v=lO1gpzakbik",
        },
      ],
    },
    {
      id: 3,
      title: "Sostieni con il corpo",
      description:
        "Usa un linguaggio del corpo delicato, che trasmetta sicurezza.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ammorbidisci il viso.",
            "Inclinati leggermente in avanti.",
            "Tieni le spalle rilassate.",
            "Annuisci lentamente una volta.",
            "Usa piccoli segnali come: capisco.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il tuo corpo può aiutare l'altra persona a sentirsi al sicuro.\nQuando il corpo è calmo, il tuo ascolto sembra più sincero.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Ti stanno raccontando qualcosa di difficile.\n\nTu:\n• Mantieni un contatto visivo calmo\n• Ti inclini leggermente in avanti\n• Annuisci una volta\n• Dici: "capisco."\n\nNon interrompi. Resti in quiete e presente.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo corpo ha reso il momento più sicuro?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Anche il tuo corpo ha ascoltato.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Presenting Body Language - Listening Tips",
          url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
        },
      ],
    },
    {
      id: 4,
      title: "Usa la pausa di 2 secondi",
      description: "Fai una pausa prima di riflettere.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Lascia che finisca di parlare.",
            "Aspetta 1-2 secondi.",
            "Fai un respiro silenzioso.",
            "Rifletti ciò che hai sentito.",
            "Fai una domanda aperta se serve.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una piccola pausa mostra pazienza.\nTi impedisce di intervenire troppo in fretta e rende la tua risposta più attenta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Finisce di parlare.\n\nTu aspetti un respiro.\n\nPoi dici:\n"Sembra davvero frustrante."\n\nLa pausa ti impedisce di reagire troppo in fretta. Rende la tua risposta più attenta.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La pausa ha reso la tua risposta più calma e attenta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Un respiro silenzioso ha mostrato cura vera.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "6 Reflective Listening Skills Combined - Chris Voss",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
        },
      ],
    },
  ],
};
