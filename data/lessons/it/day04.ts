import { Lesson } from "../types";

/*
  Italian translation of day04. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day04: Lesson = {
  id: 4,
  day: 4,
  title: "Immobilità calma",
  description: "Usa la quiete per dare più forza alle tue parole.",
  estimatedDurationMinutes: 15,

  skillName: "Movimento controllato",
  identityFrame: "Una persona che sa restare ferma e si muove con intenzione.",

  content: "",

  identityShift:
    "Stai diventando una persona che si muove con intenzione.\nNon ti muovi per la tensione.\nTi muovi quando aiuta il tuo messaggio.\nIl controllo calmo diventa la tua presenza naturale.",

  reflectionPrompts: [
    "Quale piccolo movimento ho notato per primo oggi?",
    "Che cosa mi ha aiutato a fermarlo?",
    "Quando la quiete ha reso più forte il mio messaggio?",
    "Nella prossima conversazione, quando farò una pausa prima di parlare?",
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Il controllo calmo comunica sicurezza.\nIl Giorno 3 hai allenato la postura calma. Oggi elimini i piccoli movimenti che la indeboliscono.\nPiù controllo spesso appare più sicuro di più movimento.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "I piccoli movimenti nervosi portano l'attenzione lontano dalle tue parole.\nToccarti il viso, muovere una gamba o agitare le mani può farti sembrare in tensione, anche quando il tuo messaggio è buono.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La quiete mostra controllo calmo.\nChi parla con calma non si muove per la tensione. Si muove con intenzione, poi torna alla quiete.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Ferma il tuo movimento nervoso principale",
      description:
        "Nota il tuo movimento nervoso principale e sostituiscilo con una posizione di riposo calma.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Individua il movimento che fai più spesso: gamba, mani, viso o una penna.",
            "Appoggia bene entrambi i piedi a terra.",
            "Rilassa le spalle. Appoggia le mani sulla scrivania o vicino alla pancia.",
            "Resta immobile per 60 secondi mentre ascolti.",
            "Se senti l'impulso di muoverti, espira lentamente e rilassa la mascella.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un piccolo gesto nervoso si ripete finché non distrae chi ti ascolta.\nL'obiettivo non è bloccarti. È notare il movimento e tornare alla calma.",
        },
        {
          type: "callout",
          title: "Usalo oggi",
          variant: "insight",
          text: "In due conversazioni di oggi, usa un solo gesto se ti serve. Poi torna alla tua posizione di riposo.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Hai notato il tuo movimento nervoso prima che prendesse il sopravvento?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Meno tensione visibile, più calma.",
        },
      ],
      videos: [
        {
          label: "6 Body Language Gestures that Make You Appear Nervous",
          url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
        },
      ],
    },
    {
      id: 2,
      title: "Usa punti di appoggio",
      description: "Dai stabilità al corpo prima che l'agitazione cominci.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Appoggia leggermente gli avambracci sul tavolo, o la punta delle dita sulle cosce.",
            "Tieni ferma una mano mentre l'altra fa un gesto breve.",
            "Sposta telefono e penna fuori portata.",
            "Controlla mascella, spalle e gambe. Espira lentamente e rilassati.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un corpo con punti di appoggio si muove meno.\nQuando il corpo si sente sostenuto, trasmetti più calma e ti concentri meglio sulla conversazione.",
        },
        {
          type: "callout",
          title: "Usalo oggi",
          variant: "insight",
          text: "In una riunione o conversazione, tieni il corpo appoggiato e le spalle rilassate.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Il corpo si è sentito più stabile e calmo?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "L'hai fermato prima che iniziasse.",
        },
      ],
      videos: [
        {
          label: "Avoid Fidgeting with your Hands",
          url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
        },
      ],
    },
    {
      id: 3,
      title: "Usa gesti chiari",
      description: "Usa meno gesti e rendili chiari.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli il tuo punto chiave prima di parlare.",
            "Usa un gesto chiaro per quel punto.",
            "Parla lentamente e mantieni il gesto per un momento.",
            "Poi lascia riposare le mani.",
            "Se parte un movimento involontario, fermati per un respiro e continua.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I gesti chiari aiutano il messaggio. Quelli ripetuti o casuali distraggono.\nIl gesto migliore sostiene un punto, poi si ferma.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Elenchi tre priorità. Contale con calma sulle dita. Poi lascia riposare le mani.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Il tuo gesto ha sostenuto il punto invece di distrarre?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Meno gesti rendono il tuo messaggio più forte.",
        },
      ],
    },
    {
      id: 4,
      title: "Muoviti, fai una pausa, parla",
      description: "Separa il movimento dalle parole.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Prima muoviti.",
            "Fai una pausa di un respiro.",
            "Parla con chiarezza.",
            "Torna alla quiete tra una frase e l'altra.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Se ti muovi e parli insieme, le persone notano entrambe le cose.\nLa quiete prima di parlare rende le tue parole più facili da seguire. Una breve pausa dice: questo punto è importante.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Ti avvicini alla lavagna. Pausa. Poi spieghi. Le persone si concentrano sulle tue parole.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "La pausa ha reso le tue parole più chiare?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Questo è controllo calmo.",
        },
      ],
    },
  ],

  videos: [
    {
      label: "6 Body Language Gestures that Make You Appear Nervous",
      url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
    },
    {
      label: "Avoid Fidgeting with your Hands",
      url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
    },
  ],
};
