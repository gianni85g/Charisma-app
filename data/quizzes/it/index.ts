import type { QuizQuestion } from "@/data/lessons/types";

/*
  Italian quiz overrides, keyed by day. Partial by design: any day not present
  falls back to English (see getQuizForLesson in ../index.ts). Add translated
  quizzes per day as content lands. `correctAnswer` indices match the English
  source (option order is preserved).
*/
export const QUIZZES_IT: Partial<Record<number, QuizQuestion[]>> = {
  1: [
    {
      id: 1,
      question: "Quale comportamento mostra meglio la presenza?",
      options: [
        "Preparare la risposta mentre l'altro parla",
        "Cercare di mostrare sicurezza",
        "Dare piena attenzione a chi sta parlando",
        "Evitare il contatto visivo",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Lo scopo principale della Calma del mattino è:",
      options: [
        "Aumentare la produttività",
        "Creare una base calma per la giornata",
        "Migliorare la tecnica di respirazione",
        "Svegliarsi più in fretta",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "A quale passaggio ti aiuta la Pausa Potente?",
      options: [
        "Dallo stress al rilassamento",
        "Dalla sicurezza alla calma",
        "Dalla reattività all'intenzionalità",
        "Dal silenzio al parlare",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "La Pausa Potente è più utile quando:",
      options: [
        "Senti la voglia di interrompere o accelerare",
        "Sei già in uno stato di calma",
        "Vuoi parlare più in fretta",
        "Ti senti fuori dalla conversazione",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Perché le ancore quotidiane sono efficaci?",
      options: [
        "Migliorano la memoria",
        "Eliminano il bisogno di consapevolezza",
        "Collegano la presenza ai gesti di ogni giorno",
        "Ti danno un'aria sicura",
      ],
      correctAnswer: 2,
    },
  ],
  2: [
    {
      id: 1,
      question: "Quale espressione del viso comunica meglio calore?",
      options: [
        "Un sorriso tirato con la mascella contratta",
        "Un viso inespressivo e immobile",
        "Un viso rilassato con sguardo morbido",
        "Evitare ogni espressione",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Lo scopo principale del viso neutro morbido è:",
      options: [
        "Apparire più attraente",
        "Allenarsi a recitare sicurezza",
        "Sembrare una persona calma e avvicinabile tra un'espressione e l'altra",
        "Controllare le emozioni",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Un ritmo naturale di contatto visivo significa:",
      options: [
        "Mantenere il contatto visivo costante",
        "Evitare il contatto visivo mentre parli",
        "Guardare per 2-5 secondi, staccare un attimo, poi tornare",
        "Guardare solo mentre ascolti",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Se il contatto visivo sembra troppo intenso, cosa fai?",
      options: [
        "Sorridi di più",
        "Parli più in fretta",
        "Distogli lo sguardo un attimo, respiri, rilassi gli occhi e poi torni",
        "Eviti del tutto il contatto visivo",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Perché allenare il calore nelle situazioni a bassa pressione?",
      options: [
        "Per fare colpo sugli sconosciuti",
        "Per rendere il calore automatico e naturale",
        "Per controllare le conversazioni",
        "Per testare le reazioni delle persone",
      ],
      correctAnswer: 1,
    },
  ],
  3: [
    {
      id: 1,
      question: "Quale postura appare calma e stabile?",
      options: [
        "Spalle curve e testa bassa",
        "Postura alta con spalle rilassate e petto aperto",
        "Stare all'indietro con le braccia incrociate",
        "Guardare il pavimento mentre cammini",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Quando entri in una stanza, dovresti:",
      options: [
        "Entrare di fretta",
        "Guardare il telefono",
        "Fermarti, respirare ed entrare con calma",
        "Incrociare le braccia",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Una leggera inclinazione in avanti, da seduti, comunica:",
      options: [
        "Nervosismo",
        "Interesse e attenzione",
        "Disagio",
        "Impazienza",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Perché tenere le mani visibili è utile da seduti?",
      options: [
        "Danno un'aria indaffarata",
        "Comunicano apertura e tranquillità",
        "Riducono i movimenti",
        "Ti fanno sembrare più forte",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Quando usare il reset di 10 secondi?",
      options: [
        "Solo al mattino",
        "Prima di una riunione, durante una conversazione e quando entri in una stanza",
        "Solo quando c'è nervosismo",
        "Dopo la fine di una riunione",
      ],
      correctAnswer: 1,
    },
  ],
  4: [
    {
      id: 1,
      question: "La quiete aiuta il tuo messaggio perché:",
      options: [
        "Alza il volume della voce",
        "Riduce le distrazioni",
        "Accelera il discorso",
        "Aggiunge più movimento",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "La posizione di riposo ti aiuta a:",
      options: [
        "Gesticolare di più",
        "Sostituire il tuo movimento nervoso principale",
        "Muoverti più in fretta",
        "Nascondere le mani",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "I punti di appoggio aiutano a creare:",
      options: [
        "Instabilità",
        "Più movimento",
        "Calma prima che parta l'agitazione",
        "Più energia",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Gesti chiari significa:",
      options: [
        "Un gesto chiaro per ogni punto",
        "Tanti gesti",
        "Nessun gesto",
        "Gesti veloci",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Qual è l'ordine giusto?",
      options: [
        "Parla → Muoviti → Pausa",
        "Muoviti → Pausa → Parla",
        "Pausa → Parla → Muoviti",
        "Muoviti e parla insieme",
      ],
      correctAnswer: 1,
    },
  ],
  5: [
    {
      id: 1,
      question: "Su cosa si concentra il reset 5-4-3-2-1?",
      options: [
        "I ricordi",
        "I piani futuri",
        "I tuoi sensi",
        "La risoluzione dei problemi",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Qual è lo scopo del rilascio muscolare?",
      options: [
        "Aumentare l'energia",
        "Aiutare il corpo a rilassarsi",
        "Parlare più forte",
        "Pensare più in fretta",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Perché dare un nome a un'emozione aiuta?",
      options: [
        "Rende l'emozione più forte",
        "Ti fa reagire più in fretta",
        "Rende l'emozione più chiara",
        "Nasconde l'emozione",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Cosa significa STOP?",
      options: [
        "Siediti, Pensa, Osserva, Esegui",
        "Fermati, Fai un respiro, Osserva, Prosegui",
        "Rallenta, Parla, Organizza, Pausa",
        "Alzati, Girati, Apri, Presenta",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Perché una presenza calma costruisce fiducia?",
      options: [
        "Mostra controllo e stabilità",
        "Aumenta la velocità",
        "Evita il silenzio",
        "Fa colpo sulle persone",
      ],
      correctAnswer: 0,
    },
  ],
  6: [
    {
      id: 1,
      question: "Parlare sul respiro ti aiuta a non suonare:",
      options: ["Con sicurezza", "Con chiarezza", "Di fretta", "Con calma"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Rallentare un po' migliora:",
      options: ["Il volume", "La chiarezza", "Il vocabolario", "L'intonazione"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Finali di frase chiari comunicano:",
      options: ["Incertezza", "Dubbio", "Sicurezza", "Fretta"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Gli intercalari indeboliscono il messaggio perché:",
      options: [
        "Aggiungono chiarezza",
        "Aumentano l'energia",
        "Creano rumore in più",
        "Danno autorevolezza",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Una breve pausa può comunicare:",
      options: ["Confusione", "Sicurezza", "Nervosismo", "Debolezza"],
      correctAnswer: 1,
    },
  ],
  7: [
    {
      id: 1,
      question: "Stare esattamente di fronte a una persona può sembrare:",
      options: ["Rilassante", "Collaborativo", "Di sfida", "Neutro"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Che cosa crea una distanza sottile?",
      options: [
        "Il contatto visivo",
        "La postura aperta",
        "Gli oggetti davanti al corpo",
        "Il sorriso",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Una leggera inclinazione in avanti mostra:",
      options: ["Disagio", "Sicurezza", "Attenzione", "Distanza"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Se una persona si allontana, dovresti:",
      options: [
        "Avvicinarti di più",
        "Restare dove sei",
        "Lasciare più spazio",
        "Guardare altrove",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Un buon uso dello spazio risulta:",
      options: ["Dominante", "Invadente", "Aperto e comodo", "Rigido"],
      correctAnswer: 2,
    },
  ],
  8: [
    {
      id: 1,
      question: "Cosa viene prima nel ciclo di ascolto?",
      options: [
        "Dare un consiglio",
        "Riflettere ciò che hai sentito",
        "Fare tante domande",
        "Raccontare la tua storia",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Cosa ti aiuta a evitare la breve pausa?",
      options: [
        "Il silenzio",
        "L'ascolto",
        "L'interruzione",
        "Il contatto visivo",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Perché nominare le emozioni?",
      options: [
        "Per sembrare più intelligente",
        "Per chiudere la conversazione",
        "Per aiutare la persona a sentirsi capita",
        "Per dare consigli",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Cosa dovresti evitare, se non te lo chiedono?",
      options: ["Ascoltare", "Riassumere", "Dare consigli", "Fare domande"],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Quale domanda sostiene l'ascolto attivo?",
      options: [
        "Perché non l'hai risolto?",
        "Ne sei sicuro?",
        "Cosa è più difficile in questo momento?",
        "Hai sbagliato qualcosa?",
      ],
      correctAnswer: 2,
    },
  ],
  9: [
    {
      id: 1,
      question: "Cosa rende naturale il rispecchiamento?",
      options: [
        "Copiare tutto subito",
        "Rispecchiare un piccolo segnale dopo una breve attesa",
        "Usare gesti più grandi",
        "Parlare di più",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Cosa dovresti rispecchiare per primo?",
      options: [
        "Tutto in una volta",
        "Un piccolo segnale del corpo o della voce",
        "Solo l'espressione del viso",
        "Solo i gesti delle mani",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Se il rispecchiamento sembra finto, dovresti:",
      options: [
        "Rispecchiare più in fretta",
        "Usare più segnali",
        "Renderlo più piccolo",
        "Avvicinarti di più",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Sintonizzarsi sulla voce può includere:",
      options: [
        "Ritmo o tono",
        "Solo il volume",
        "Solo il silenzio",
        "Solo la velocità",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Il rispecchiamento naturale aiuta le persone a sentirsi:",
      options: [
        "Sotto pressione",
        "Giudicate",
        "Più a proprio agio",
        "Confuse",
      ],
      correctAnswer: 2,
    },
  ],
  10: [
    {
      id: 1,
      question: "Cosa ti aiuta a essere costante?",
      options: ["Parlare di più", "Un rituale", "La velocità", "La sicurezza"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qual è il primo passo del rituale?",
      options: ["Focus", "Respiro", "Parlare", "Pausa"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Come sai che il tuo rituale funziona?",
      options: [
        "Pensandoci",
        "Usandolo in situazioni reali",
        "Leggendolo",
        "Guardando video",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Cosa previene il reset?",
      options: [
        "La sicurezza",
        "La tensione rimasta",
        "Il parlare",
        "L'ascolto",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Perché scegliere una sola abilità focus?",
      options: [
        "Per fare più cose insieme",
        "Per evitare i progressi",
        "Per migliorare più in fretta",
        "Per semplificare il codice",
      ],
      correctAnswer: 2,
    },
  ],
};
