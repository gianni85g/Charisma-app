import { Lesson } from "../types";

/*
  Italian translation of day17. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day17: Lesson = {
  id: 17,
  day: 17,
  title: "Racconta storie brevi e chiare",
  description:
    "Usa storie brevi per rendere il tuo punto più facile da ricordare.",
  estimatedDurationMinutes: 15,

  skillName: "Storie brevi",
  identityFrame: "Una persona che spiega le idee con storie brevi e chiare.",

  content: "",

  identityShift:
    "Stai diventando una persona con storie chiare e utili.\nNon cerchi di fare colpo.\nParti in fretta.\nTieni chiaro il punto.\nChiudi con un risultato.\nQuesto è raccontare con chiarezza.",

  reflectionPrompts: [
    "Quale storia breve ha funzionato meglio oggi?",
    "Ho tenuto chiaro il punto?",
    "Sono rimasto sotto i 60 secondi?",
    "Domani mi concentrerò su: aggancio, difficoltà, soluzione o risultato.",
  ],

  videos: [
    {
      label: "Business Storytelling Made Easy [TED]",
      url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
    },
    {
      label: "The Simplest Storytelling Technique to Hook Your Audience",
      url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
    },
    {
      label: "How to Tell a Story When Public Speaking",
      url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
    },
    {
      label: "Improving Storytelling Skills",
      url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "I fatti informano. Le storie restano.\nIl Giorno 16 hai dato struttura a un punto chiaro. Oggi dai struttura a una storia breve.\nUna buona storia non deve essere lunga. Le servono un percorso chiaro e un punto chiaro.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Molte storie perdono le persone perché divagano.\nTroppo contesto, troppi dettagli laterali, nessun finale chiaro. Le persone smettono di ascoltare prima che la storia arrivi al punto.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Una struttura breve crea impatto.\nSituazione. Difficoltà. Soluzione. Successo.\nQuattro parti semplici rendono una storia chiara e facile da ricordare.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Usa 4 parti semplici",
      description: "Racconta una storia in quattro momenti brevi.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli una piccola storia della tua settimana.",
            "Situazione: di' cosa stava succedendo.",
            "Difficoltà: di' cosa è andato storto.",
            "Soluzione: di' cosa hai fatto.",
            "Successo: di' cosa è cambiato.",
            "Resta sotto i 60 secondi.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Ogni parte ha un compito.\nQuando l'ordine è chiaro, le persone capiscono il punto più in fretta.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Situazione: la settimana scorsa avevo una presentazione.\nDifficoltà: ero nel nervosismo e senza preparazione.\nSoluzione: la sera prima ho ripassato i punti chiave.\nSuccesso: è andata molto meglio del previsto.\nQuattro parti brevi rendono la storia facile da seguire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Sei riuscito a raccontarla in meno di 60 secondi?\nIl punto è arrivato chiaro?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Una storia intera in meno di un minuto.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Business Storytelling Made Easy [TED]",
          url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
        },
      ],
    },
    {
      id: 2,
      title: "Parti dove diventa interessante",
      description:
        "Apri con la parte che fa venire voglia della riga successiva.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli il momento più interessante della tua storia.",
            "Parti da lì.",
            "Fai una piccola pausa.",
            "Spiega solo il contesto che serve.",
            "Prosegui con la difficoltà o la svolta.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La prima riga cattura l'attenzione.\nSe parti troppo da lontano, le persone perdono interesse prima che la storia inizi.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Inizio piatto: la settimana scorsa stavo decidendo se andare...\nInizio con curiosità: stavo per annullare all'ultimo minuto.\nPoi continua: ma si è rivelata la scelta migliore della settimana.\nParti dal momento interessante, poi spiega.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La tua prima riga ha fatto venire voglia della successiva?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "La tua prima riga si è guadagnata la seconda.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Simplest Storytelling Technique to Hook Your Audience",
          url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
        },
      ],
    },
    {
      id: 3,
      title: "Usa un risultato chiaro",
      description: "Chiudi con un numero o un cambiamento chiaro.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Scegli un risultato utile dalla tua storia.",
            "Mettilo nella riga del successo.",
            "Usa un numero o un cambiamento chiaro.",
            "Non aggiungere dettagli extra.",
            "Chiudi quando il punto è chiaro.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un risultato fa sembrare la storia completa.\nBastano un numero, un cambiamento o una lezione. Più risultati la indeboliscono.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Senza un risultato chiaro: è andata meglio di prima.\nCon un risultato chiaro: ho finito il 30% più in fretta di prima.\nAltra opzione: abbiamo ridotto il processo da 5 passaggi a 3.\nUn risultato chiaro rende la storia più credibile.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il risultato ha reso la storia più completa e credibile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Un numero l'ha resa credibile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Tell a Story When Public Speaking",
          url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
        },
      ],
    },
    {
      id: 4,
      title: "Usa ma e così",
      description: "Crea movimento invece di elencare eventi.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Trova il momento in cui inizia il problema.",
            "Usa ma per introdurre il problema.",
            "Trova il momento in cui rispondi.",
            "Usa così per mostrare cosa hai fatto dopo.",
            "Tieni la storia breve.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una storia diventa noiosa quando è un elenco di eventi.\nMa crea tensione. Così mostra la risposta. Insieme fanno muovere la storia.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Piatto: ho iniziato il progetto, e poi ho avuto problemi, e poi li ho risolti.\nCon movimento: ho iniziato il progetto, ma ho incontrato problemi, così ho semplificato l'approccio.\nMa aggiunge tensione. Così mostra cosa hai fatto dopo.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Ma e così hanno reso la storia più facile da seguire?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Ma e così l'hanno tenuta in movimento.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improving Storytelling Skills",
          url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
        },
      ],
    },
  ],
};
