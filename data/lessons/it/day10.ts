import { Lesson } from "../types";

/*
  Italian translation of day10. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Completa il Modulo 1: Presenza",
  description:
    "Rivedi i tuoi progressi e costruisci un semplice rituale di reset.",
  estimatedDurationMinutes: 15,

  skillName: "Rituale di presenza",
  identityFrame:
    "Una persona che sa tornare a una presenza calma quando lo decide.",

  content: "",

  identityShift:
    "Non stai più solo allenando la presenza.\nSai tornarci quando lo decidi.\nSai che cosa ti aiuta.\nUsi un rituale semplice.\nLa tua presenza sta diventando affidabile.",

  reflectionPrompts: [
    "Quale abilità ora mi viene più naturale?",
    "Quale è ancora incostante?",
    "Quale abilità continuerò a rafforzare?",
    "Il mio rituale ha cambiato come mi sentivo prima di parlare?",
  ],

  videos: [
    {
      label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Hai costruito le fondamenta della presenza.\nHai allenato respiro calmo, postura, quiete, voce, ascolto e rispecchiamento.\nOggi unisci tutto in un semplice rituale per le conversazioni reali.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Le abilità svaniscono quando non le ripeti.\nMagari sai che cosa ti aiuta a sentire calma, ma nel momento ti dimentichi di usarlo.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "La revisione mostra cosa sta funzionando. Un rituale ti aiuta a ripeterlo.\nUn solo focus chiaro ti aiuta a continuare a migliorare. Oggi consolidi la tua presenza.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Rivedi le tue abilità di presenza",
      description: "Guarda cosa è già solido e cosa richiede più pratica.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Datti un voto da 1 a 5, adesso",
          items: [
            "Respiro calmo e presenza",
            "Volto caldo e contatto visivo",
            "Postura calma",
            "Quiete e movimento controllato",
            "Calma sotto pressione",
            "Voce calma e chiara",
            "Uso dello spazio",
            "Ascolto profondo",
            "Rispecchiamento naturale",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La revisione mostra i tuoi progressi reali.\nAlcune abilità ora sono più forti, altre ancora altalenanti. È normale. Scegli un'abilità forte e una da migliorare.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Quale abilità è la più forte? Quale richiede più pratica?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Ora sai a che punto sei.",
        },
      ],
      videos: [
        {
          label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
        },
      ],
    },
    {
      id: 2,
      title: "Costruisci il tuo rituale di 15 secondi",
      description: "Crea un modo semplice per tornare alla presenza calma.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Respiro: fai un'inspirazione lenta e un'espirazione lenta.",
            "Rilascio: abbassa le spalle e rilassa la mascella.",
            "Focus: scegli una parola: Stabile, Caldo o Chiaro.",
            "Visualizza: immagina la tua prima frase.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un rituale ti dà un modo ripetibile per tornare alla presenza.\nNon devi ricordare ogni abilità in una volta. Una breve sequenza calma corpo e mente.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Prima di una conversazione respiri, rilassi le spalle, pensi Chiaro e immagini la tua prima frase.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Riesci a completare il tuo rituale in circa 15 secondi?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Ora hai un modo semplice per tornare alla calma quando ti serve.",
        },
      ],
    },
    {
      id: 3,
      title: "Usa il rituale nei momenti reali",
      description: "Allena il rituale prima di diversi livelli di pressione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Pressione bassa: usalo prima di un'interazione semplice.",
            "Pressione media: usalo prima di una conversazione normale.",
            "Pressione alta: usalo prima di un momento stressante.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un'abilità diventa affidabile quando la usi in situazioni reali.\nParti dal facile, poi sali. Il corpo impara che la presenza calma è disponibile ovunque.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Bassa: prima di ordinare un caffè.\nMedia: prima di una telefonata.\nAlta: prima di una riunione o una conversazione difficile.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Il rituale ti ha dato anche solo un po' più di stabilità?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "La tua presenza diventa più affidabile quando la usi nei momenti reali.",
        },
      ],
    },
    {
      id: 4,
      title: "Reset dopo la conversazione",
      description: "Lascia andare la tensione dopo le interazioni.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Fermati per 10 secondi.",
            "Fai un'espirazione lenta.",
            "Rilassa le spalle.",
            "Di' in silenzio: Chiuso.",
            "Passa al momento successivo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un'interazione tesa può restare nel corpo anche dopo che è finita.\nUn breve reset chiude il cerchio, così non porti la tensione nel momento successivo.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Dopo un momento teso ti fermi, espiri e dici: Chiuso.\nPoi vai avanti senza portarti dietro la tensione.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Il reset ti ha aiutato a lasciare andare la tensione rimasta?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Hai lasciato andare la tensione invece di portarla con te.",
        },
      ],
    },
    {
      id: 5,
      title: "Scegli la tua abilità focus",
      description: "Scegli un'abilità di presenza da continuare a rafforzare.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli l'abilità con il voto più basso.",
            "Scrivi un semplice piano se-allora.",
            "Esempio: se mi sento di fretta, allora rallento l'espirazione.",
            "Esempio: se inizio a parlare, allora controllo la postura.",
            "Usa quel piano domani.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Cercare di migliorare tutto insieme crea sovraccarico.\nUn'abilità focus dà al cervello un bersaglio chiaro. Un focus piccolo crea progressi costanti.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Hai un focus chiaro per domani?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Un focus, un piano. Sei a posto per domani.",
        },
      ],
    },
  ],
};
