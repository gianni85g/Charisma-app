import { Lesson } from "../types";

/*
  Italian translation of day13. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day13: Lesson = {
  id: 13,
  day: 13,
  title: "Usa un linguaggio del corpo chiaro",
  description:
    "Usa mani e viso per rendere il tuo messaggio più facile da credere.",
  estimatedDurationMinutes: 15,

  skillName: "Linguaggio del corpo chiaro",
  identityFrame:
    "Una persona con un linguaggio del corpo calmo, aperto e chiaro.",

  content: "",

  identityShift:
    "Stai diventando una persona il cui corpo sostiene il messaggio.\nNon cerchi di recitare.\nTi muovi con intenzione.\nUsi segnali aperti.\nAppari come una persona chiara, calma e affidabile.",

  reflectionPrompts: [
    "Quale gesto mi è venuto più naturale oggi?",
    "Quando le mie mani si muovevano a caso?",
    "Quale posizione di riposo era la più calma?",
    "Domani mi concentrerò su: dimensione dei gesti, palmi aperti o posizione di riposo.",
  ],

  videos: [
    {
      label: "Simple Rule for Using Hand Gestures",
      url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
    },
    {
      label: "Powerful Hand Gestures for Public Speaking",
      url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
    },
    {
      label: "Body Language & Public Speaking: Hand Gestures",
      url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
    },
    {
      label: "7 Powerful Hand Gestures You Should Be Using",
      url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il tuo corpo può rendere il messaggio più facile da capire.\nIl Giorno 12 hai allenato un discorso chiaro. Oggi mani, viso e postura sostengono le tue parole.\nUn buon linguaggio del corpo non recita.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "I gesti casuali creano rumore visivo.\nLe mani nascoste riducono la fiducia, troppo movimento distrae, e quando il corpo non è in linea con il messaggio, le persone ci credono meno.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "I gesti controllati creano chiarezza.\nUn viso calmo, mani aperte e gesti con uno scopo rendono la comunicazione più facile da credere.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Resta dentro il riquadro dei gesti",
      description: "Tieni i gesti centrati e controllati.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Immagina un riquadro dalla vita al petto.",
            "Tieni i gesti al suo interno.",
            "Evita gesti sopra le spalle.",
            "Usa un gesto per un punto.",
            "Dopo il punto, riporta le mani a riposo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I gesti grandi o casuali portano l'attenzione lontano dalle tue parole.\nUn riquadro chiaro tiene il movimento controllato e facile da seguire.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Troppo grande:\n"È una GRANDE idea" con le braccia larghe e in alto.\n\nControllato:\n"È una grande idea" con le mani che si muovono appena all\'altezza del petto.\n\nGesti più piccoli tengono il focus sulle tue parole.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "I tuoi movimenti erano più controllati e meno di distrazione?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Meno movimento significa meno distrazione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Simple Rule for Using Hand Gestures",
          url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
        },
      ],
    },
    {
      id: 2,
      title: "Usa i palmi aperti",
      description: "Mostra apertura e calma.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Rilassa le mani.",
            "Gira i palmi leggermente verso l'alto o verso l'esterno.",
            "Evita di puntare il dito con forza.",
            "Usa i palmi aperti quando offri un'idea.",
            "Riporta le mani a una posizione di riposo calma.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Mani nascoste o dita puntate rendono il messaggio chiuso o teso.\nI palmi aperti risultano più morbidi e rendono le tue parole più facili da credere.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Chiuso:\n"Penso che questa sia l\'opzione migliore" con le braccia incrociate o le mani nascoste.\n\nAperto:\n"Penso che questa sia l\'opzione migliore" con i palmi visibili e rilassati.\n\nI palmi aperti rendono le stesse parole più calme e oneste.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "I palmi aperti hanno reso il messaggio più morbido e credibile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Mani aperte, messaggio aperto.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Powerful Hand Gestures for Public Speaking",
          url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
        },
      ],
    },
    {
      id: 3,
      title: "Abbina il gesto al punto",
      description: "Usa un gesto per un significato.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Conta sulle dita per gli elenchi.",
            "Usa una piccola presa per un dettaglio.",
            "Apri leggermente entrambe le mani per un'idea più grande.",
            "Fai una pausa dopo il gesto.",
            "Riporta le mani in posizione neutra.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I gesti sono utili quando rendono l'idea più facile da vedere.\nQuando il gesto è in linea con il punto, le persone capiscono più in fretta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Di\':\n"Ci sono tre priorità."\nContale sulle dita.\n\nDi\':\n"È un piccolo dettaglio."\nUsa un piccolo gesto di presa.\n\nDi\':\n"Questa è un\'idea più grande."\nApri leggermente entrambe le mani.\n\nIl gesto aiuta le persone a vedere cosa intendi.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il gesto ha reso il punto più chiaro?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hanno potuto vedere la tua idea, non solo sentirla.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Body Language & Public Speaking: Hand Gestures",
          url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
        },
      ],
    },
    {
      id: 4,
      title: "Torna a una posizione di riposo calma",
      description: "Usa la quiete tra un gesto e l'altro.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una posizione di riposo comoda.",
            "Appoggia le mani in grembo, sul tavolo o vicino alla pancia.",
            "Usa un gesto quando fai un punto.",
            "Riporta le mani a riposo.",
            "Tieni le spalle rilassate.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I gesti sono più forti quando c'è quiete tra uno e l'altro.\nSe le mani continuano a muoversi, ogni gesto perde significato.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Senza controllo:\nLe tue mani continuano a muoversi mentre ascolti.\n\nCon controllo:\nLe tue mani riposano con calma mentre ascolti.\nFai un gesto quando parli.\nPoi torni alla quiete.\n\nLa quiete tra i gesti rende ogni movimento più intenzionale.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Tornare a riposo ha reso i tuoi gesti più controllati?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La quiete ha dato valore a ogni gesto.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Powerful Hand Gestures You Should Be Using",
          url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
        },
      ],
    },
  ],
};
