import { Lesson } from "../types";

/*
  Italian translation of day23. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day23: Lesson = {
  id: 23,
  day: 23,
  title: "Sintonizzati e guida con delicatezza",
  description:
    "Sintonizzati su ritmo ed energia in modo naturale, così le persone si sentono più a proprio agio.",
  estimatedDurationMinutes: 15,

  skillName: "Calibrazione naturale",
  identityFrame:
    "Una persona che si adatta con naturalezza agli altri senza perdere se stessa.",

  content: "",

  identityShift:
    "Stai diventando una persona che si adatta con facilità.\nNon cerchi di imitare.\nTi sintonizzi con naturalezza.\nGuidi con delicatezza.\nResti autentica.\nQuesta è la tranquillità sociale naturale.",

  reflectionPrompts: [
    "Quando sintonizzarmi è stato naturale oggi?",
    "Quando è sembrato forzato?",
    "Sono rimasto autentico mentre mi adattavo?",
    "Domani mi concentrerò su: corpo, voce o energia.",
  ],

  videos: [
    {
      label: "Mirroring someone's cue",
      url: "https://www.youtube.com/shorts/DErSg-bNJko",
    },
    {
      label:
        "The Mirroring Technique: The Secret to Building Instant Connection",
      url: "https://www.youtube.com/watch?v=hs7il71k4e8",
    },
    {
      label: "Mirroring | Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il comfort cresce quando la tua energia è adatta al momento.\nIl Giorno 22 hai notato i segnali sociali. Oggi usi quei segnali per sintonizzarti con leggerezza e guidare con delicatezza.\nNon copi le persone. Ti adatti con cura.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Troppa discordanza crea attrito. Troppa copia sembra finta.\nSe la tua energia è lontana da quella dell'altra persona, la conversazione risulta più difficile del necessario.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La connessione naturale inizia dalla calibrazione.\nNota il suo ritmo, rispecchia un piccolo segnale e guida l'energia con delicatezza se serve.\nL'obiettivo è il comfort, non il controllo.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Rispecchia un segnale del corpo",
      description: "Rispecchia con leggerezza un segnale fisico.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota un segnale: postura, inclinazione o angolo della testa.",
            "Aspetta 2-3 secondi.",
            "Rispecchialo in parte.",
            "Tieni il corpo rilassato.",
            "Torna alla posizione neutra più tardi.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I segnali del corpo rendono una conversazione più familiare.\nUn piccolo segnale basta per creare comfort senza sembrare finto.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "L'altra persona si inclina un po' in avanti mentre ascolta.\nAspetti un momento, poi ti inclini leggermente in avanti anche tu.\n\nRispecchi un solo piccolo segnale.\nNon tutto.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "L'interazione è stata più fluida senza sembrare finta?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Comfort, senza dire una parola.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring someone's cue",
          url: "https://www.youtube.com/shorts/DErSg-bNJko",
        },
      ],
    },
    {
      id: 2,
      title: "Rispecchia un segnale della voce",
      description: "Sintonizzati su ritmo, tono o energia.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ascolta prima di rispondere.",
            "Nota il suo ritmo, tono o energia.",
            "Scegli un segnale su cui sintonizzarti.",
            "Regolati un po'.",
            "Torna alla tua voce naturale quando il momento cambia.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il ritmo della voce influisce su quanto una conversazione è facile.\nUna piccola sintonia vocale aiuta la conversazione a scorrere.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "L'altra persona parla piano e con calma.\nTu rispondi un po' più lentamente e ammorbidisci il tono.\n\nRispecchi un solo segnale della voce.\nNon tutta la tua personalità.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua voce è stata più facile da seguire per l'altra persona?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La conversazione è diventata più fluida.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Mirroring Technique: The Secret to Building Instant Connection",
          url: "https://www.youtube.com/watch?v=hs7il71k4e8",
        },
      ],
    },
    {
      id: 3,
      title: "Sintonizzati, poi guida con calma",
      description: "Prima incontra l'energia, poi guidala con delicatezza.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota l'energia dell'altra persona.",
            "Sintonizzati con leggerezza per un breve momento.",
            "Rallenta il respiro.",
            "Rilassa le spalle.",
            "Ammorbidisci ritmo e tono.",
            "Nota se il momento diventa più calmo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le persone si rilassano più facilmente quando prima si sentono incontrate.\nSe una persona è tesa, passare subito alla calma sembra scollegato. Sintonizzati un attimo, poi ammorbidisci.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "L'altra persona parla in fretta e con tensione.\nTi sintonizzi un attimo, così si sente incontrata.\nPoi rallenti il ritmo e rilassi il tono.\n\nPrima incontri la sua energia, poi la guidi con delicatezza verso il basso.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "L'interazione è diventata più calma senza che tu la forzassi?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Prima li hai incontrati, poi hai calmato il momento.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring | Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 4,
      title: "Resta autentico",
      description: "Adattati senza perdere te stesso.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Chiediti: mi sento ancora me stesso?",
            "Se sì, continua con leggerezza.",
            "Se no, torna più vicino al tuo stile naturale.",
            "Tieni voce e corpo rilassati.",
            "Concentrati sul comfort, non sulla recita.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il rispecchiamento deve comunque sembrare te.\nL'obiettivo è la connessione, non la recita.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "L'altra persona è rumorosa e animata.\nTu non la copi esattamente.\nAlzi un po' la tua energia, ma resti naturale.\n\nTi adatti senza perdere te stesso.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Sei rimasto autentico mentre ti adattavi?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Ti sei adattato e sei rimasto te stesso.",
          variant: "win",
        },
      ],
    },
  ],
};
