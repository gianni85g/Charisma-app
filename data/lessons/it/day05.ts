import { Lesson } from "../types";

/*
  Italian translation of day05. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Mantieni la calma sotto pressione",
  description: "Fermati, respira e scegli la tua risposta.",
  estimatedDurationMinutes: 15,

  skillName: "Calma sotto pressione",
  identityFrame: "Una persona che mantiene la calma e sceglie come rispondere.",

  content: "",

  identityShift:
    "Stai diventando una persona che non reagisce subito.\nTi fermi.\nRespiri.\nScegli la tua risposta.\nLa calma sotto pressione diventa parte di te.",

  reflectionPrompts: [
    "Quando un reset mi ha aiutato di più oggi?",
    "Quale reset ha funzionato meglio per me?",
    "Dove farò una pausa più in anticipo domani?",
  ],

  videos: [
    {
      label: "The 5-4-3-2-1 Method",
      url: "https://www.youtube.com/watch?v=30VMIEmA114",
    },
    {
      label: "Progressive Muscle Relaxation Training",
      url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
    },
    {
      label: "Emotion Identification",
      url: "https://www.youtube.com/watch?v=INdkaV_94wM",
    },
    {
      label:
        "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
      url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Hai imparato a calmare corpo, viso, postura e movimento.\nMa la calma è più difficile quando la pressione sale.\nOggi alleni come fermarti in anticipo, fare un reset rapido e scegliere la tua risposta.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Lo stress spesso inizia in piccolo.\nPetto contratto. Pensieri veloci. La voglia di reagire.\nSe non lo noti in tempo, il corpo prende il controllo prima che la mente scelga.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Le persone calme non reagiscono subito.\nSi fermano, fanno un reset e rispondono.\nMomenti diversi richiedono reset diversi.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa il reset 5-4-3-2-1",
      description: "Riporta la mente al presente.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nomina 5 cose che vedi.",
            "Nomina 4 cose che percepisci al tatto.",
            "Nomina 3 suoni che senti.",
            "Nomina 2 odori che senti.",
            "Nomina 1 sapore che senti.",
            "Fai un respiro lento.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Quando la mente corre, è difficile rispondere con chiarezza.\nQuesto reset riporta la tua attenzione al presente. Usalo prima di una chiamata, una riunione o una conversazione difficile.",
        },
        {
          type: "callout",
          title: "Se ti sembra difficile",
          text: "Se non trovi un odore o un sapore, nomina semplicemente una cosa che noti nel corpo o nel respiro.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua attenzione era più presente dopo il reset?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai riportato la mente al presente.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 5-4-3-2-1 Method",
          url: "https://www.youtube.com/watch?v=30VMIEmA114",
        },
      ],
    },
    {
      id: 2,
      title: "Sciogli la tensione del corpo",
      description: "Aiuta il corpo a rilassarsi in fretta.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Alza le spalle e tieni per 3 secondi.",
            "Rilasciale lentamente.",
            "Stringi un pugno e tieni per 3 secondi.",
            "Rilassa la mano.",
            "Contrai dolcemente il viso per 3 secondi.",
            "Rilascialo.",
            "Fai un respiro lento.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La pressione spesso si mostra prima nel corpo.\nContrai dolcemente, rilascia lentamente. Il rilascio insegna al corpo che cosa si prova quando c'è calma.",
        },
        {
          type: "callout",
          title: "Usalo oggi",
          text: "Prima di un momento sociale, usa questo reset se il corpo è contratto.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Spalle, mascella o mani erano più rilassate?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai aiutato il corpo a tornare alla calma.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Progressive Muscle Relaxation Training",
          url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
        },
      ],
    },
    {
      id: 3,
      title: "Dai un nome all'emozione",
      description: "Nota l'emozione, così diventa più facile da gestire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fermati per un respiro.",
            "Chiediti: che cosa sto provando adesso?",
            "Dagli un nome con una parola semplice.",
            "Dilla in silenzio nella tua mente.",
            "Fai un altro respiro lento.",
            "Poi continua con calma.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le emozioni forti diventano più difficili da gestire quando restano vaghe.\nBasta una parola onesta. Non serve la parola perfetta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Prima di parlare noti: sento nervosismo.\nDargli un nome ti aiuta a mantenere lucidità invece di reagire in automatico.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Dare un nome all'emozione l'ha resa più chiara o meno intensa?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai capito l'emozione invece di reagirci.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Emotion Identification",
          url: "https://www.youtube.com/watch?v=INdkaV_94wM",
        },
      ],
    },
    {
      id: 4,
      title: "Usa lo STOP",
      description: "Fermati prima di reagire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora: il metodo STOP",
          items: [
            "S: Stop. Fermati.",
            "T: Take a breath. Fai un respiro lento.",
            "O: Observe. Osserva pensieri ed emozioni.",
            "P: Proceed. Prosegui con calma.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una reazione veloce può peggiorare il momento.\nUna breve pausa ti dà lo spazio per scegliere una risposta migliore.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Qualcuno ti interrompe.\nTi fermi, respiri, noti l'emozione e rispondi con calma.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Usalo oggi",
          text: "Usa lo STOP una volta oggi, quando senti la voglia di reagire di scatto.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La pausa ti ha aiutato a scegliere la risposta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai fatto la pausa prima di reagire.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
          url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
        },
      ],
    },
  ],
};
