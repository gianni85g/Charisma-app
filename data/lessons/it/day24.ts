import { Lesson } from "../types";

/*
  Italian translation of day24. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Resta stabile sotto pressione",
  description: "Nota le emozioni in anticipo e rispondi con più controllo.",
  estimatedDurationMinutes: 15,

  skillName: "Stabilità emotiva",
  identityFrame:
    "Una persona che nota le emozioni in anticipo e risponde per scelta.",

  content: "",

  identityShift:
    "Stai diventando una persona che resta radicata dentro.\nNon cerchi di soffocare l'emozione.\nNoti in anticipo i segnali del corpo.\nControlli la storia prima di reagire.\nRispondi per scelta.\nQuesto è controllo emotivo calmo.",

  reflectionPrompts: [
    "Quale segnale del corpo è comparso per primo oggi?",
    "Quale cambiamento emotivo ho gestito meglio?",
    "Ho controllato la storia prima di reagire?",
    "Domani mi concentrerò su: notare, nominare, riformulare o prendere le distanze.",
  ],

  videos: [
    {
      label: "How Do Emotions Influence our Body?",
      url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
    },
    {
      label: "How Healthy People Regulate Their Emotions",
      url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
    },
    {
      label: "Resilience vs. Reactivity: How to Take Control of Your Emotions",
      url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
    },
    {
      label: "The Power of One Assumption [TEDx]",
      url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "La pressione spesso inizia nel corpo.\nIl Giorno 23 hai sintonizzato e guidato l'energia. Oggi guidi prima la tua energia.\nNota in anticipo i segnali emotivi, fermati e scegli una risposta più stabile.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Quando ti sfuggono i primi segnali, l'emozione prende il sopravvento.\nIl petto si contrae, i pensieri accelerano e la tua risposta diventa automatica.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La consapevolezza crea spazio.\nNota il segnale, nomina l'emozione, controlla la storia e recuperi la scelta.\nLa stabilità non è soffocare l'emozione. È rispondere con più controllo.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Mappa le emozioni nel corpo",
      description: "Impara dove si manifestano fisicamente le emozioni.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Passa in rassegna petto, stomaco, spalle, mascella e viso.",
            "Nota dove compare per prima la tensione.",
            "Nomina la sensazione senza giudizio.",
            "Fai un respiro lento.",
            "Aspetta prima di parlare.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Le emozioni si manifestano nel corpo prima di diventare una reazione piena.\nSe cogli in anticipo il segnale del corpo, hai più possibilità di scelta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Prima di parlare noti:\nPetto contratto. Mascella contratta.\n\nDici a te stesso:\n"Questa è tensione."\n\nNoti il segnale del corpo prima che l\'emozione prenda il sopravvento.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Dove si manifestano per prime le tue emozioni?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Questa volta hai colto il segnale in anticipo.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Do Emotions Influence our Body?",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
        },
      ],
    },
    {
      id: 2,
      title: "Dai un nome all'emozione",
      description: "Nomina l'emozione prima che diventi una reazione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fermati quando senti tensione.",
            "Chiediti: cosa sto provando?",
            "Nominala con una parola.",
            "Fai un respiro.",
            "Scegli con cura la frase successiva.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un'emozione è più difficile da gestire quando resta vaga.\nUna parola semplice dà alla mente qualcosa di chiaro su cui lavorare.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Senti il petto contrarsi prima di rispondere.\n\nDici in silenzio:\n"Questa è frustrazione."\n\nPoi respiri e rispondi con più calma.\nDare un nome all\'emozione ti aiuta a rallentare la reazione.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Dare un nome all'emozione l'ha resa più facile da gestire?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una parola ti ha comprato una scelta.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Healthy People Regulate Their Emotions",
          url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
        },
      ],
    },
    {
      id: 3,
      title: "Cambia la storia",
      description: "Sposta il significato che dai all'innesco.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota la storia negativa automatica.",
            "Chiediti: cos'altro potrebbe essere vero?",
            "Scegli una spiegazione più calma.",
            "Fai un respiro lento.",
            "Rispondi partendo dalla storia più calma.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un picco emotivo rapido nasce dalla prima storia che la tua mente racconta.\nQuella storia può essere incompleta. Una spiegazione più calma ammorbidisce l'emozione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Storia automatica:\n"Hanno ignorato il mio messaggio."\n\nStoria più calma:\n"Forse sono solo impegnati in questo momento."\n\nUna spiegazione più calma riduce il picco emotivo.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "L'emozione è calata quando è cambiata la storia?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una storia più calma, una risposta più calma.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "Resilience vs. Reactivity: How to Take Control of Your Emotions",
          url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
        },
      ],
    },
    {
      id: 4,
      title: "Controlla prima la storia",
      description: "Verifica il significato invece di leggere nel pensiero.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Nota il presupposto difensivo.",
            "Fermati prima di reagire.",
            "Usa una frase di verifica delicata.",
            "Chiedi: ho capito bene?",
            "Ascolta la risposta.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Non ogni primo presupposto è vero.\nControllare il significato ti tiene lucido e calmo invece di creare una tensione che non serviva.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: 'Invece di dare per scontato:\n"Sono arrabbiati con me."\n\nDici:\n"Mi sembra che tu sia preoccupato per i tempi. Ho capito bene?"\n\nControlli il significato prima di reagire.',
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Controllare la storia ha evitato una reazione inutile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai verificato invece di indovinare.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Power of One Assumption [TEDx]",
          url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
        },
      ],
    },
  ],
};
