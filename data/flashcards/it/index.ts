import type { Flashcard } from "@/data/lessons/types";

/*
  Italian flashcard overrides, keyed by day. Partial by design: any day not
  present falls back to English (see getFlashcardsForLesson in ../index.ts).
  Add translated decks per day as content lands.
*/
export const FLASHCARDS_IT: Partial<Record<number, Flashcard[]>> = {
  1: [
    {
      id: 1,
      question: "Che cosa significa presenza in questa lezione?",
      answer:
        "Presenza significa prestare piena attenzione alla persona che hai davanti, senza fretta e senza distrazioni.",
    },
    {
      id: 2,
      question: "Che cos'è una base calma?",
      answer:
        "Una base calma è uno stato interno stabile: ti aiuta a rispondere con calma invece di reagire d'impulso.",
    },
    {
      id: 3,
      question: "Come influisce il respiro sulla presenza?",
      answer:
        "Il respiro lento rilassa il corpo, rallenta la voce e schiarisce la mente, creando una presenza calma.",
    },
    {
      id: 4,
      question: "Che cos'è la Pausa Potente?",
      answer:
        "La Pausa Potente è una breve pausa di respiro (inspira 4s, espira 6s) che ti aiuta a rispondere con calma sotto pressione.",
    },
    {
      id: 5,
      question: "Che cos'è un'ancora fisica?",
      answer:
        "Un'ancora fisica è un gesto quotidiano (come aprire una porta) che ti ricorda di tornare alla presenza.",
    },
  ],
  2: [
    {
      id: 1,
      question: "Che cosa significa calore del viso in questa lezione?",
      answer:
        "Calore del viso significa avere un'espressione rilassata e aperta, che fa sentire gli altri accolti e a proprio agio.",
    },
    {
      id: 2,
      question: "Che cos'è il viso neutro morbido?",
      answer:
        "È una mascella rilassata, labbra appena rivolte verso l'alto e sguardo morbido. Non serio, non sorridente: solo calmo e aperto.",
    },
    {
      id: 3,
      question: "Qual è il ritmo naturale del contatto visivo?",
      answer:
        "Guarda per 2-5 secondi, sposta brevemente lo sguardo di lato, poi torna. Circa il 70% del tempo mentre ascolti, il 50% mentre parli.",
    },
    {
      id: 4,
      question: "Perché è importante che viso e parole siano allineati?",
      answer:
        "Quando viso, voce e parole dicono la stessa cosa, le persone si fidano di più. Segnali in contrasto creano confusione.",
    },
    {
      id: 5,
      question: "Che cosa rende vero un sorriso?",
      answer:
        "Un sorriso vero coinvolge occhi e guance, non solo la bocca. Nasce dal pensare a qualcosa di davvero piacevole.",
    },
  ],
  3: [
    {
      id: 1,
      question: "Com'è una postura calma?",
      answer:
        "Piedi ben appoggiati, petto aperto, spalle rilassate e mento dritto.",
    },
    {
      id: 2,
      question: "Che cos'è il reset di 10 secondi?",
      answer:
        "Un reset rapido: piedi ben appoggiati, schiena dritta, petto aperto, spalle rilassate, mento dritto e respiro lento.",
    },
    {
      id: 3,
      question: "Come ci si siede con calma?",
      answer:
        "Piedi ben appoggiati a terra, schiena dritta, petto aperto e mani visibili.",
    },
    {
      id: 4,
      question: "Che cos'è il reset privato?",
      answer:
        "Stare in piedi con la schiena dritta e respirare lentamente prima di un momento importante.",
    },
    {
      id: 5,
      question: "Perché la postura influisce sulla sicurezza?",
      answer:
        "La postura cambia respiro e tensione del corpo, e questo cambia quanta stabilità senti.",
    },
  ],
  4: [
    {
      id: 1,
      question: "Che effetto hanno i movimenti nervosi?",
      answer: "Distraggono le persone e indeboliscono il tuo messaggio.",
    },
    {
      id: 2,
      question: "Che cos'è la posizione di riposo?",
      answer:
        "Una posizione calma del corpo che sostituisce il tuo movimento nervoso principale.",
    },
    {
      id: 3,
      question: "Perché usare punti di appoggio?",
      answer:
        "Aiutano il corpo a restare calmo prima che l'agitazione cominci.",
    },
    {
      id: 4,
      question: "Che cosa sono i gesti chiari?",
      answer:
        "Un gesto chiaro per un punto chiave, poi le mani tornano a riposo.",
    },
    {
      id: 5,
      question: "Perché usare muoviti, pausa, parla?",
      answer: "Aiuta le persone a concentrarsi sulle tue parole.",
    },
  ],
  5: [
    {
      id: 1,
      question: "Che cosa fa il reset 5-4-3-2-1?",
      answer: "Riporta la tua attenzione al presente.",
    },
    {
      id: 2,
      question: "Perché usare il rilascio muscolare?",
      answer: "Aiuta il corpo a rilassarsi.",
    },
    {
      id: 3,
      question: "Perché dare un nome all'emozione?",
      answer: "Ti aiuta a capire l'emozione e a reagire di meno.",
    },
    {
      id: 4,
      question: "A cosa serve lo STOP?",
      answer: "Ti aiuta a fermarti prima di reagire.",
    },
    {
      id: 5,
      question: "Perché è importante radicarti nel presente?",
      answer: "Ti aiuta a mantenere la calma e a rispondere con più chiarezza.",
    },
  ],
  6: [
    {
      id: 1,
      question: "Cosa significa parlare sul respiro?",
      answer: "Significa dire una frase breve a ogni espirazione.",
    },
    {
      id: 2,
      question: "Perché rallentare un po'?",
      answer: "Rende la tua voce più chiara e calma.",
    },
    {
      id: 3,
      question: "Cosa significa chiudere l'ultima parola?",
      answer:
        "Significa concludere la frase con chiarezza, con un tono più basso.",
    },
    {
      id: 4,
      question: "Cosa dovrebbe sostituire gli intercalari?",
      answer: "Una breve pausa.",
    },
    {
      id: 5,
      question: "Perché rallentare aiuta?",
      answer: "Rende la tua voce più chiara e calma.",
    },
  ],
  7: [
    {
      id: 1,
      question: "Perché usare una leggera angolazione?",
      answer:
        "Riduce la pressione e risulta più naturale che stare esattamente di fronte.",
    },
    {
      id: 2,
      question: "Che cosa creano le barriere fisiche?",
      answer: "Creano distanza e ti fanno sembrare una persona meno aperta.",
    },
    {
      id: 3,
      question: "Che cosa mostra una piccola inclinazione in avanti?",
      answer: "Mostra attenzione e interesse.",
    },
    {
      id: 4,
      question: "Qual è una buona distanza di partenza?",
      answer: "Circa un braccio di distanza.",
    },
    {
      id: 5,
      question: "Perché il posizionamento è importante?",
      answer: "Cambia quanto le persone si sentono comode e connesse.",
    },
  ],
  8: [
    {
      id: 1,
      question: "Che cos'è il ciclo rifletti, poi chiedi?",
      answer: "Rifletti ciò che hai sentito, poi fai una domanda aperta.",
    },
    {
      id: 2,
      question: "Perché una breve pausa è utile?",
      answer: "Ti aiuta a non interrompere e mostra attenzione calma.",
    },
    {
      id: 3,
      question: "Perché nominare un'emozione?",
      answer: "Aiuta l'altra persona a sentirsi capita.",
    },
    {
      id: 4,
      question: "Che cosa dovresti evitare, se non te lo chiedono?",
      answer: "Dare consigli troppo presto.",
    },
    {
      id: 5,
      question: "Perché le domande aperte sono importanti?",
      answer: "Tengono l'attenzione sull'altra persona.",
    },
  ],
  9: [
    {
      id: 1,
      question: "Che cos'è il rispecchiamento naturale?",
      answer:
        "È sintonizzarsi con delicatezza su un piccolo segnale dell'altra persona.",
    },
    {
      id: 2,
      question: "Perché il rispecchiamento deve restare piccolo?",
      answer: "Perché rispecchiare troppo sembra finto.",
    },
    {
      id: 3,
      question: "Cosa puoi rispecchiare nel linguaggio del corpo?",
      answer: "Postura, inclinazione o angolo della testa.",
    },
    {
      id: 4,
      question: "Cosa puoi rispecchiare nella voce?",
      answer: "Ritmo, tono o energia.",
    },
    {
      id: 5,
      question: "Quando funziona meglio il rispecchiamento?",
      answer: "Quando è ritardato, piccolo e naturale.",
    },
  ],
  10: [
    {
      id: 1,
      question: "Perché rivedere le tue abilità?",
      answer: "Per vedere cosa è solido e cosa va rafforzato.",
    },
    {
      id: 2,
      question: "Quali sono le 4 parti del rituale?",
      answer: "Respiro, rilascio, focus, visualizza.",
    },
    {
      id: 3,
      question: "Quando un'abilità è davvero tua?",
      answer: "Quando la usi in situazioni reali.",
    },
    {
      id: 4,
      question: "Che cosa fa il reset dopo la conversazione?",
      answer: "Ti aiuta a lasciare andare la tensione rimasta.",
    },
    {
      id: 5,
      question: "Perché concentrarsi su una sola abilità?",
      answer: "Per migliorare più in fretta senza sovraccarico.",
    },
  ],
};
