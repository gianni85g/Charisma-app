import { Lesson } from "../types";

/*
  Italian translation of day09. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Rispecchiamento naturale",
  description:
    "Sintonizzati con delicatezza, così le conversazioni diventano più facili e naturali.",
  estimatedDurationMinutes: 15,

  skillName: "Rispecchiamento gentile",
  identityFrame:
    "Una persona che mette gli altri a proprio agio sintonizzandosi in modo delicato e naturale.",

  content: "",

  identityShift:
    "Stai diventando una persona che crea comfort senza forzarlo.\nNon copi le persone.\nNoti il loro ritmo e lo incontri con delicatezza.\nLe persone si sentono rilassate con te.",

  reflectionPrompts: [
    "Quando sintonizzarmi è stato naturale oggi?",
    "Quale segnale è stato più facile da rispecchiare?",
    "Quando è sembrato forzato?",
    "Domani, quale elemento rispecchierò per primo?",
  ],

  videos: [
    {
      label: "How to Build Rapport | Tony Robbins",
      url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
    },
    {
      label: "Mirroring / Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
    {
      label: "Social Mirroring Example",
      url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Sintonizzarsi con delicatezza crea comfort.\nIl Giorno 8 hai imparato ad ascoltare in profondità. Oggi rendi la tua presenza ancora più facile da vivere.\nNon copi le persone. Ti sintonizzi con delicatezza sul loro ritmo.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Alcune conversazioni sembrano rigide perché l'energia non è in sintonia.\nUna persona parla veloce mentre l'altra parla piano. Quando i ritmi sono troppo diversi, la connessione diventa più difficile.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Le persone si rilassano quando l'altra persona sembra familiare e alla mano.\nRispecchia un piccolo segnale: postura, ritmo, tono o energia.\nFallo in modo sottile, con un piccolo ritardo e con rispetto.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Rispecchia il corpo con delicatezza",
      description:
        "Rispecchia un segnale del corpo, lentamente e con naturalezza.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota un segnale: postura, inclinazione o angolo della testa.",
            "Aspetta 2-3 secondi.",
            "Rispecchialo in parte, non esattamente.",
            "Tieni il corpo rilassato.",
            "Torna alla posizione neutra quando ti viene naturale.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Quando rispecchi con delicatezza un segnale del corpo, l'interazione sembra più familiare.\nL'obiettivo è il comfort, non la copia.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "L'altra persona si inclina in avanti mentre parla.\nDopo qualche secondo, ti inclini leggermente in avanti anche tu.\nLo mantieni piccolo, così resta naturale.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Il rispecchiamento è stato naturale o è sembrato forzato?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Hai reso la conversazione più facile senza forzarla.",
        },
      ],
      videos: [
        {
          label: "How to Build Rapport | Tony Robbins",
          url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
        },
      ],
    },
    {
      id: 2,
      title: "Sintonizzati sullo stile di voce",
      description: "Rispecchia un segnale della voce: ritmo, tono o energia.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota quanto veloce parla l'altra persona.",
            "Nota il tono: morbido, stabile o energico.",
            "Scegli un segnale su cui sintonizzarti.",
            "Regolati un po', non in modo drastico.",
            "Torna alla tua voce naturale quando il momento cambia.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il ritmo della voce influisce su quanto una conversazione è comoda.\nUna sintonia vocale delicata aiuta la conversazione a scorrere.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "L'altra persona parla piano e con calma.\nTu rallenti un po' e ammorbidisci il tono.\nIl flusso diventa più facile.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "La tua voce era più in sintonia con il suo ritmo?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "La tua voce ha reso la conversazione più naturale.",
        },
      ],
      videos: [
        {
          label: "Mirroring / Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 3,
      title: "Sintonizzati sull'energia",
      description: "Regola la tua energia senza perdere te stesso.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota se la sua energia è calma, neutra o vivace.",
            "Sposta un po' la tua energia verso la sua.",
            "Tieni voce e corpo rilassati.",
            "Resta naturale.",
            "Non esagerare.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Troppa energia risulta intensa. Troppo poca crea distanza.\nIncontra la sua energia a metà strada, senza diventare qualcun altro.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "L'altra persona è rilassata e parla piano.\nTu abbassi un po' l'intensità e rallenti il ritmo.\nLa conversazione scorre meglio.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "La tua energia ha reso la conversazione più equilibrata?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Hai creato tranquillità sintonizzandoti sul ritmo emotivo del momento.",
        },
      ],
    },
    {
      id: 4,
      title: "Mantieni il rispecchiamento naturale",
      description: "Usa uno o due segnali, poi torna al tuo stile.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un segnale del corpo o della voce.",
            "Aspetta 2-3 secondi prima di rispecchiarlo.",
            "Rispecchialo in modo leggero.",
            "Nota se la conversazione diventa più facile.",
            "Torna al tuo stile naturale.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il rispecchiamento funziona meglio quando è piccolo e rispettoso.\nSe copi troppo, sembra finto. Crea tranquillità restando naturale.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "L'altra persona parla con calma e sta leggermente in avanti.\nTu rallenti un po' e ti inclini appena in avanti.\nPoi torni alla tua postura naturale.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Hai rispecchiato in modo leggero, senza sembrare una copia?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Hai reso la conversazione facile restando te stesso.",
        },
      ],
      videos: [
        {
          label: "Social Mirroring Example",
          url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
        },
      ],
    },
  ],
};
