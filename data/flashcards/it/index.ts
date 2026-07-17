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
  11: [
    {
      id: 1,
      question: "Perché parlare più piano sulle parole importanti?",
      answer: "Può far ascoltare le persone con più attenzione.",
    },
    {
      id: 2,
      question: "Perché cambiare tono sulle parole chiave?",
      answer: "Aiuta la voce a suonare meno piatta e più naturale.",
    },
    {
      id: 3,
      question: "Cosa sono il ritmo corto e il ritmo fluido?",
      answer:
        "Il ritmo corto suona chiaro e forte. Il ritmo fluido suona facile e naturale.",
    },
    {
      id: 4,
      question: "Cosa significa mettere in risalto una parola?",
      answer: "Significa far spiccare una parola importante.",
    },
    {
      id: 5,
      question: "Perché usare la varietà vocale?",
      answer: "Rende la tua voce più chiara e interessante.",
    },
  ],
  12: [
    {
      id: 1,
      question: "Che cosa fa una micro-pausa?",
      answer: "Rende il tuo discorso più lento e più facile da seguire.",
    },
    {
      id: 2,
      question: "Che cosa fa una pausa d'impatto?",
      answer: "Fa sembrare più importanti le parole che vengono dopo.",
    },
    {
      id: 3,
      question: "Cosa può sostituire un intercalare?",
      answer: "Un breve respiro silenzioso.",
    },
    {
      id: 4,
      question: "Perché usare frasi brevi?",
      answer: "Rendono le idee più facili da dire con chiarezza.",
    },
    {
      id: 5,
      question: "Perché il silenzio può aiutare il tuo discorso?",
      answer: "Dà più tempo a te e a chi ascolta.",
    },
  ],
  13: [
    {
      id: 1,
      question: "Perché tenere i gesti piccoli?",
      answer:
        "I gesti più piccoli sono più facili da controllare e creano meno rumore visivo.",
    },
    {
      id: 2,
      question: "Che cosa mostrano i palmi aperti?",
      answer:
        "Mostrano apertura e possono rendere il tuo messaggio più credibile.",
    },
    {
      id: 3,
      question: "Perché il gesto deve essere in linea con il messaggio?",
      answer: "Rende l'idea più facile da capire.",
    },
    {
      id: 4,
      question: "Che cos'è una posizione di riposo calma?",
      answer:
        "Una posizione naturale delle mani a cui torni quando non stai gesticolando.",
    },
    {
      id: 5,
      question: "Perché il linguaggio del corpo è importante?",
      answer: "Aiuta le persone a credere e capire il tuo messaggio.",
    },
  ],
  14: [
    {
      id: 1,
      question: "Che cos'è uno spunto di conversazione?",
      answer:
        "Una parte di ciò che ha detto l'altra persona da cui puoi continuare.",
    },
    {
      id: 2,
      question: "Che cosa fa l'eco?",
      answer: "Aiuta l'altra persona a dire di più.",
    },
    {
      id: 3,
      question: "Perché condividere in breve?",
      answer:
        "Tiene la conversazione in equilibrio senza farla diventare solo su di te.",
    },
    {
      id: 4,
      question: "Cosa può far ripartire una conversazione ferma?",
      answer: "Un'osservazione semplice e una domanda leggera.",
    },
    {
      id: 5,
      question: "Perché il flusso è importante in conversazione?",
      answer: "Rende la conversazione più facile e naturale.",
    },
  ],
  15: [
    {
      id: 1,
      question: "Che cos'è l'onestà semplice?",
      answer: "Condividere qualcosa di vero in modo calmo e breve.",
    },
    {
      id: 2,
      question: "Perché la condivisione deve essere in linea con la relazione?",
      answer: "Perché la fiducia si costruisce a passi.",
    },
    {
      id: 3,
      question: "Cosa rende solida una storia?",
      answer: "Dire cosa è successo e cosa hai fatto.",
    },
    {
      id: 4,
      question: "Che cos'è il controllo anti-sfogo?",
      answer: "Una breve pausa per chiederti perché vuoi condividerlo.",
    },
    {
      id: 5,
      question: "Perché una piccola onestà costruisce fiducia?",
      answer: "Perché aiuta le persone a sentirsi al sicuro e connesse.",
    },
  ],
  16: [
    {
      id: 1,
      question: "Perché una struttura chiara aiuta?",
      answer: "Rende il tuo messaggio più facile da seguire.",
    },
    {
      id: 2,
      question: "Cosa viene dopo il contesto?",
      answer: "Il problema.",
    },
    {
      id: 3,
      question: "Cosa dovrebbe venire dopo il problema?",
      answer: "Il prossimo passo o la raccomandazione.",
    },
    {
      id: 4,
      question: "Perché eliminare il superfluo?",
      answer: "Ti aiuta ad arrivare al punto più in fretta.",
    },
    {
      id: 5,
      question: "Perché mettere il punto principale all'inizio nello scritto?",
      answer: "Rende il messaggio più facile da scorrere e capire.",
    },
  ],
  17: [
    {
      id: 1,
      question: "Quali sono le 4 parti della storia?",
      answer: "Situazione, difficoltà, soluzione, successo.",
    },
    {
      id: 2,
      question: "Perché partire dove diventa interessante?",
      answer: "Aiuta le persone a voler sentire la riga successiva.",
    },
    {
      id: 3,
      question: "Perché usare un solo risultato chiaro?",
      answer: "Rende la storia più vera e credibile.",
    },
    {
      id: 4,
      question: 'Perché usare "ma" e "così"?',
      answer: "Fanno muovere la storia.",
    },
    {
      id: 5,
      question: "Perché tenere le storie brevi?",
      answer: "Aiuta le persone a seguire il punto.",
    },
  ],
  18: [
    {
      id: 1,
      question: "Perché il linguaggio specifico aiuta?",
      answer: "Rende il tuo messaggio più facile da immaginare e da credere.",
    },
    {
      id: 2,
      question: "Cosa viene dopo la prova?",
      answer: "Il rischio.",
    },
    {
      id: 3,
      question: "Cosa dovrebbe venire dopo il rischio?",
      answer: "Il prossimo passo.",
    },
    {
      id: 4,
      question: "Perché nominare il rischio con calma?",
      answer: "Tiene la conversazione stabile e credibile.",
    },
    {
      id: 5,
      question: "Perché rendere chiaro il prossimo passo?",
      answer: "Rende l'azione più facile.",
    },
  ],
  19: [
    {
      id: 1,
      question: "Perché nominare subito l'obiettivo?",
      answer: "Aiuta il gruppo a concentrarsi.",
    },
    {
      id: 2,
      question: "Perché mostrare il percorso?",
      answer: "Aiuta le persone a seguire la conversazione più facilmente.",
    },
    {
      id: 3,
      question: "Cosa fare quando il gruppo divaga?",
      answer: "Riconoscilo brevemente, poi torna all'obiettivo principale.",
    },
    {
      id: 4,
      question: "Perché chiudere con il risultato?",
      answer: "Così le persone sanno cosa è stato deciso e cosa succede dopo.",
    },
    {
      id: 5,
      question: "Cosa rende calma la guida di un gruppo?",
      answer: "Direzione chiara senza forzature.",
    },
  ],
  20: [
    {
      id: 1,
      question: "Perché rivedere le tue abilità?",
      answer: "Per vedere cosa è solido e cosa va rafforzato.",
    },
    {
      id: 2,
      question: "Perché combinare un punto di forza con uno debole?",
      answer: "Un'abilità forte aiuta a sostenere una più debole.",
    },
    {
      id: 3,
      question: "Cosa fare per prima cosa davanti a un'obiezione?",
      answer: "Una pausa.",
    },
    {
      id: 4,
      question: "Perché scegliere una sola abilità focus?",
      answer: "Per migliorare più in fretta senza sovraccarico.",
    },
    {
      id: 5,
      question: "Che cos'è l'integrazione?",
      answer: "Usare più abilità insieme nelle situazioni reali.",
    },
  ],
  21: [
    {
      id: 1,
      question: "Cosa dovresti ascoltare oltre alle parole?",
      answer: "Tono, ritmo, pause e tensione del viso.",
    },
    {
      id: 2,
      question: "Cosa viene prima nel ciclo di empatia?",
      answer: "Riflettere ciò che l'altra persona prova o intende.",
    },
    {
      id: 3,
      question: "Cosa viene dopo la riflessione?",
      answer: "Una domanda aperta.",
    },
    {
      id: 4,
      question: "Come può il corpo sostenere l'ascolto?",
      answer:
        "Con un viso morbido, una leggera inclinazione, un piccolo cenno e segnali calmi.",
    },
    {
      id: 5,
      question: "Perché una breve pausa prima di rispondere?",
      answer: "Mostra pazienza e aiuta la conversazione ad andare più a fondo.",
    },
  ],
  22: [
    {
      id: 1,
      question: "Quali sono i tre strati da notare?",
      answer: "Parole, tono e corpo.",
    },
    {
      id: 2,
      question: "Che cos'è la temperatura sociale?",
      answer: "Il tono emotivo della stanza: caldo, neutro o teso.",
    },
    {
      id: 3,
      question: "Che cos'è una discordanza?",
      answer: "Quando parole e segnali non sono allineati.",
    },
    {
      id: 4,
      question: "Come dovresti rispondere ai segnali nascosti?",
      answer: "Con delicatezza, senza pressione.",
    },
    {
      id: 5,
      question: "Perché i segnali sociali sono importanti?",
      answer: "Ti aiutano a notare cosa sta succedendo davvero.",
    },
  ],
  23: [
    {
      id: 1,
      question: "Cosa dovresti rispecchiare per primo?",
      answer: "Un piccolo segnale del corpo o della voce.",
    },
    {
      id: 2,
      question: "Perché il rispecchiamento deve restare sottile?",
      answer: "Perché copiare troppo sembra finto o mette a disagio.",
    },
    {
      id: 3,
      question: 'Cosa significa "sintonizzati, poi guida"?',
      answer:
        "Prima incontra l'energia dell'altra persona, poi guida con delicatezza il momento verso la calma.",
    },
    {
      id: 4,
      question: "Cosa fare se il rispecchiamento sembra finto?",
      answer: "Tornare più vicino al tuo stile naturale.",
    },
    {
      id: 5,
      question: "Perché la calibrazione naturale aiuta?",
      answer:
        "Aiuta le persone a sentirsi più a proprio agio mentre tu resti autentico.",
    },
  ],
  24: [
    {
      id: 1,
      question: "Perché notare prima le emozioni nel corpo?",
      answer:
        "Perché le emozioni spesso si manifestano nel corpo prima che la mente reagisca.",
    },
    {
      id: 2,
      question: "Cosa fa cambiare la storia?",
      answer: "Aiuta a ridurre la reazione emotiva.",
    },
    {
      id: 3,
      question: "A cosa serve prendere le distanze?",
      answer: "Crea spazio per pensare con più lucidità.",
    },
    {
      id: 4,
      question: "Perché verificare i presupposti?",
      answer:
        "Per evitare di reagire a una storia che potrebbe non essere vera.",
    },
    {
      id: 5,
      question: "Cosa crea stabilità emotiva?",
      answer: "Consapevolezza, spazio e una risposta più calma.",
    },
  ],
  25: [
    {
      id: 1,
      question: "Perché rallentare prima di dire qualcosa di importante?",
      answer:
        "Perché un inizio calmo rende le tue parole più facili da notare e da prendere sul serio.",
    },
    {
      id: 2,
      question: "Cosa fa una premessa sincera?",
      answer:
        "Ti aiuta a partire da ciò che è vero per te invece di suonare vago.",
    },
    {
      id: 3,
      question: "Perché usare la prima persona?",
      answer: "Rende il tuo messaggio più onesto, diretto e personale.",
    },
    {
      id: 4,
      question: "Cosa rende forte una breve intuizione?",
      answer: "Un'idea chiara, un esempio semplice e poi fermarsi.",
    },
    {
      id: 5,
      question: "Cosa dà più significato alle parole?",
      answer: "Onestà, chiarezza e un modo di dirle calmo.",
    },
  ],
  26: [
    {
      id: 1,
      question: "Cosa aiuta a sentire il calore?",
      answer: "Il calore aiuta le persone a sentirsi rilassate e al sicuro.",
    },
    {
      id: 2,
      question: "Cosa aiuta a sentire la chiarezza?",
      answer: "La chiarezza aiuta le persone a fidarsi della tua direzione.",
    },
    {
      id: 3,
      question: "Qual è la sequenza migliore in un momento teso?",
      answer: "Riconosci prima, poi guida con chiarezza.",
    },
    {
      id: 4,
      question: "Cosa rende efficace un confine?",
      answer: "Essere calmo, rispettoso e diretto.",
    },
    {
      id: 5,
      question: "Cosa può fare un'ancora visiva?",
      answer:
        "Aiuta la stanza a concentrarsi e rende le tue parole più solide.",
    },
  ],
  27: [
    {
      id: 1,
      question: "Che cos'è tenere il punto a voce?",
      answer:
        "Una frase breve e calma che ti aiuta a finire il punto prima che parli l'altra persona.",
    },
    {
      id: 2,
      question: "Perché tenere il punto con il corpo?",
      answer:
        "Aiuta il corpo a sostenere il confine senza sembrare aggressivo.",
    },
    {
      id: 3,
      question: "Perché ripetere la promessa?",
      answer:
        "Mostra all'altra persona che sarà ascoltata, e questo abbassa la tensione.",
    },
    {
      id: 4,
      question: "Cosa rende efficace una risposta calma a un'interruzione?",
      answer:
        "Un tono stabile, un confine chiaro e restituire la parola con rispetto.",
    },
    {
      id: 5,
      question: "Perché mettere una regola di gruppo?",
      answer:
        "Protegge lo spazio di parola per tutti e migliora l'intera conversazione.",
    },
  ],
  28: [
    {
      id: 1,
      question: "Perché trovare prima il valido?",
      answer:
        "Perché nominare ciò che è valido aiuta l'altra persona a sentirsi capita.",
    },
    {
      id: 2,
      question: "Che cos'è il metodo dello steelman?",
      answer:
        "Significa riformulare in modo equo l'idea dell'altra persona prima di aggiungere la tua preoccupazione.",
    },
    {
      id: 3,
      question: "Perché definire un piccolo test?",
      answer:
        "Perché un test sposta la conversazione dall'opinione alle prove.",
    },
    {
      id: 4,
      question: "Perché invitare una risposta?",
      answer:
        "Perché le persone sostengono di più i piani quando aiutano a costruirli.",
    },
    {
      id: 5,
      question: "Cosa rende rispettoso un dissenso?",
      answer:
        "Restare calmi, equi, chiari e concentrati sull'idea invece di attaccare la persona.",
    },
  ],
  29: [
    {
      id: 1,
      question:
        "Perché l'influenza rispettosa funziona meglio della pressione?",
      answer:
        "Perché le persone restano più aperte quando si sentono rispettate.",
    },
    {
      id: 2,
      question: "A cosa aiutano le buone domande?",
      answer:
        "Aiutano le persone a pensare con chiarezza e a raggiungere le proprie conclusioni.",
    },
    {
      id: 3,
      question: "Perché presentare le idee come opzioni?",
      answer:
        "Perché le opzioni sono più leggere e invitano alla collaborazione.",
    },
    {
      id: 4,
      question: "Cosa significa SBI?",
      answer: "Situazione, Comportamento, Impatto.",
    },
    {
      id: 5,
      question: "Cosa rende equo un feedback?",
      answer: "Fatti specifici, un impatto chiaro e nessuna colpa.",
    },
  ],
  30: [
    {
      id: 1,
      question: "Perché rivedere i tuoi progressi alla fine del percorso?",
      answer:
        "Perché vedere la tua crescita ti aiuta a notare cosa ti viene già più naturale.",
    },
    {
      id: 2,
      question: "Perché definire il tuo stile di comunicazione?",
      answer:
        "Perché dare un nome al tuo stile rende più facile usarlo di proposito.",
    },
    {
      id: 3,
      question: "Perché usare respiro e postura con le parole del tuo stile?",
      answer:
        "Perché il corpo impara attraverso la ripetizione e inizia a coincidere con l'identità.",
    },
    {
      id: 4,
      question: "Perché scegliere un solo focus a lungo termine?",
      answer:
        "Perché un focus chiaro è più facile da continuare a praticare nella vita di ogni giorno.",
    },
    {
      id: 5,
      question: "Cosa aiuta la pratica a diventare parte di te?",
      answer:
        "Ripetere le abilità che ti rappresentano finché diventano naturali.",
    },
  ],
};
