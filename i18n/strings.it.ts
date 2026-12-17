import type { StringTable } from "./strings.en";

/*
  Italian UI strings. Partial by design — any key not present here falls back to
  English (see hooks/useT.ts). Translate keys from strings.en.ts as the UI copy
  is migrated to t(). Keep the SAME meaning as the English source; no editorial
  changes.
*/
export const it: StringTable = {
  "common.cancel": "Annulla",
  "common.close": "Chiudi",
  "common.later": "Più tardi",
  "common.next": "Avanti",
  "common.ok": "OK",
  "common.continue": "Continua",
  "common.skip": "Salta",
  "common.done": "Fatto",
  "common.gotIt": "Ho capito",

  "quiz.questionOf": "Domanda {current} di {total}",
  "quiz.nextQuestion": "Domanda successiva",
  "quiz.seeResults": "Vedi i risultati",
  "quiz.complete": "Quiz completato!",
  "quiz.resultMessage":
    "Hai risposto correttamente a {score} domande su {total}.",
  "quiz.tryAgain": "Riprova",
  "quiz.backToLesson": "Torna alla lezione",

  "flashcard.question": "Domanda",
  "flashcard.answer": "Risposta",
  "flashcard.tapReveal": "Tocca per rivelare la risposta",
  "flashcard.tapQuestion": "Tocca per vedere la domanda",

  "tool.unlocked": "NUOVO STRUMENTO SBLOCCATO",
  "tool.added": "Aggiunto ai tuoi Strumenti — puoi aprirlo quando vuoi.",

  "tool.begin": "Inizia",
  "tool.stop": "Ferma",
  "tool.finish": "Concludi",
  "tool.breatheIn": "Inspira",
  "tool.breatheOut": "Espira",
  "tool.breathReset": "Bene — sei di nuovo centrato",
  "tool.breathHint": "Inspira {in}, espira {out}",
  "tool.groundReset": "Bene — sei radicato",
  "tool.groundIntro":
    "Scegli un reset per quando ti senti ansioso, teso o sopraffatto.",

  "toolkit.available": "DISPONIBILI",
  "toolkit.upcoming": "IN ARRIVO",
  "toolkit.emptyTitle": "I tuoi strumenti si stanno riempiendo",
  "toolkit.emptyText":
    "Completa le lezioni per sbloccare strumenti riutilizzabili. Si raccoglieranno qui, pronti da aprire quando vuoi.",
  "toolkit.unlocksDay": "Si sblocca il Giorno {day}",
  "toolkit.lockedA11y": "{tool}, si sblocca il giorno {day}",

  "category.calm": "Calma",
  "category.body": "Corpo",
  "category.voice": "Voce",
  "category.listening": "Ascolto",
  "category.clarity": "Chiarezza",
  "category.connection": "Connessione",
  "category.practice": "Pratica",

  "tasks.collection": "LA TUA RACCOLTA",
  "tasks.libraryTitle": "Libreria delle pratiche",
  "tasks.librarySubtitle":
    "Sfoglia le pratiche che hai sbloccato e aggiungile alla tua routine quotidiana quando vuoi.",
  "tasks.moduleLabel": "Modulo",
  "tasks.categoryLabel": "Categoria",
  "tasks.noneMatch": "Nessuna pratica corrisponde a questi filtri",
  "tasks.emptyUnlock":
    "Completa una lezione per sbloccare la tua prima pratica.",
  "tasks.tryDifferent": "Prova un modulo o una categoria diversi.",
  "tasks.clearFilters": "Cancella i filtri",
  "tasks.addToRoutine": "Aggiungi alla routine",
  "tasks.durationQuestion": "Per quanti giorni vuoi praticarla?",
  "tasks.dayCountOne": "{count} giorno",
  "tasks.dayCountMany": "{count} giorni",
  "tasks.add": "Aggiungi",

  "reminders.heading": "Promemoria quotidiani",
  "reminders.intro":
    "Un piccolo promemoria per non perdere il ritmo nel tuo percorso di 30 giorni. I promemoria restano sul tuo dispositivo — niente esce dal tuo telefono.",
  "reminders.blocked":
    "Le notifiche sono bloccate. Abilitale nelle impostazioni del dispositivo per ricevere i promemoria.",
  "reminders.lessonTitle": "Lezione quotidiana",
  "reminders.lessonSubtitle": "Un promemoria per iniziare la lezione di oggi",
  "reminders.practiceTitle": "Pratica quotidiana",
  "reminders.practiceSubtitle": "Promemoria per spuntare le tue abitudini",
  "reminders.footnoteOn":
    "I promemoria saltano i giorni che hai già completato e si aggiornano ogni volta che apri l'app.",
  "reminders.footnoteOff": "Entrambi i promemoria sono disattivati.",
  "reminders.time": "Orario",
  "reminders.pickTime": "Scegli un orario",
  "reminders.set": "Imposta",
  "reminders.webPickerTitle": "Selettore orario",
  "reminders.webPickerBody":
    "Il selettore orario nativo non è disponibile nell'anteprima web. Apri Charisma30 sul telefono per cambiare l'orario del promemoria.",
  "reminders.offTitle": "Le notifiche sono disattivate",
  "reminders.offBody":
    "Per ricevere i promemoria, consenti le notifiche per Charisma30 nelle impostazioni del dispositivo.",
  "reminders.headsUp": "Attenzione",
  "reminders.headsUpBody":
    "Promemoria impostato, ma le notifiche arrivano solo sul tuo iPhone o dispositivo Android — non nell'anteprima web.",

  "completion.finalTitle": "Ce l'hai fatta",
  "completion.finalStreak": "Il tuo percorso di 30 giorni è completo.",
  "completion.finalIdentity": "Ora sei {title}",
  "completion.finalQuote":
    "Ti eri proposto di smettere di recitare il carisma e iniziare a viverlo. Ora la pratica è tua.",
  "completion.dayComplete": "Giorno {day} completato!",
  "completion.practicesAdded": "Pratiche quotidiane aggiunte.",
  "completion.youTrained": "Hai allenato: {skill}",
  "completion.becoming": "CHI STAI DIVENTANDO",
  "completion.lift": "Oggi ti sei sentito {before} → {after} · +{delta}",
  "completion.upNext": "PROSSIMO · GIORNO {day}",

  "levelUp.title": "Livello superiore!",
  "levelUp.subtitle": "Continua a esserci — la tua presenza sta evolvendo.",

  "celebration.title": "Pratica quotidiana completata!",
  "celebration.points": "+10 Carisma",
  "celebration.subtitle":
    "Oggi ci sei stato. Continua a costruire l'abitudine.",

  "journey.kicker": "PERCORSO COMPLETATO",
  "journey.title": "Tutti i 30 giorni, fatti.",
  "journey.levelLine": "Ora sei Liv {level} · {title}",
  "journey.body":
    "Hai smesso di recitare il carisma e hai iniziato a viverlo. La pratica è tua da tenere.",
  "journey.review": "Rivivi il tuo percorso",

  "howItWorks.intro":
    "Charisma è un programma di 30 giorni. Un po' ogni giorno costruisce presenza, espressione e connessione reali. Ecco come si incastrano i pezzi.",
  "howItWorks.lesson.title": "Lezione quotidiana",
  "howItWorks.lesson.body":
    "Ogni giorno sblocca una breve lezione — circa 5 minuti. Ti insegna l'abilità del giorno.",
  "howItWorks.practice.title": "Pratica quotidiana",
  "howItWorks.practice.body":
    "Dopo la lezione, una piccola pratica quotidiana trasforma ciò che hai imparato in un'abitudine.",
  "howItWorks.toolkit.title": "Strumenti",
  "howItWorks.toolkit.body":
    "Alcune lezioni sbloccano strumenti che restano tuoi. Aprili quando vuoi dalla scheda Strumenti.",
  "howItWorks.progress.title": "Progressi",
  "howItWorks.progress.body":
    "Segui il tuo percorso di 30 giorni e osserva la tua crescita nella scheda Progressi.",
  "howItWorks.profile.title": "Profilo",
  "howItWorks.profile.body":
    "Imposta il tuo avatar e un promemoria quotidiano nel Profilo, così la pratica diventa un'abitudine.",
  "howItWorks.afterTitle": "Dopo una lezione",
  "howItWorks.afterBody":
    "Potresti sbloccare uno strumento, si apre la lezione di domani e la tua serie e i progressi si aggiornano.",
  "howItWorks.replayTour": "Rivedi il tour guidato",

  "about.desc":
    "Charisma è un percorso strutturato di 30 giorni pensato per aiutarti a costruire presenza, sicurezza, intelligenza emotiva e padronanza della comunicazione attraverso lezioni ed esercizi quotidiani. Si sviluppa in tre fasi — Presenza, Espressione e Connessione.",
  "about.community": "Community",
  "about.legal": "Note legali",
  "about.sendFeedback": "Invia un feedback",
  "about.followX": "Seguimi su X",
  "about.shareApp": "Condividi l'app",
  "about.shareMessage":
    "Prova Charisma — l'allenamento di 30 giorni per elevare la tua presenza e comunicazione.",
  "about.version": "Charisma v{version}",

  "terms.intro":
    "Benvenuto in Charisma. Utilizzando questa applicazione, accetti di seguire le regole e le linee guida descritte di seguito.",
  "terms.s1.title": "1. Uso dell'app",
  "terms.s1.body":
    "Questa app è destinata allo sviluppo personale e a scopi educativi. Non puoi copiare, rivendere o distribuire i contenuti senza autorizzazione.",
  "terms.s2.title": "2. Nessuna garanzia",
  "terms.s2.body":
    "Sebbene Charisma offra un allenamento strutturato, i risultati variano da persona a persona. Non garantiamo risultati specifici in termini di sicurezza, comunicazione o crescita personale.",
  "terms.s3.title": "3. Responsabilità dell'utente",
  "terms.s3.body":
    "Sei responsabile delle tue azioni, decisioni e del tuo benessere. Usa sempre le tecniche in contesti sicuri e rispettosi.",
  "terms.s4.title": "4. Dati e privacy",
  "terms.s4.body":
    "Questa app memorizza i dati sui progressi localmente sul tuo dispositivo. Nessuna informazione personale viene condivisa se non esplicitamente indicato.",
  "terms.s5.title": "5. Modifiche ai termini",
  "terms.s5.body":
    "Questi termini possono essere aggiornati periodicamente. L'uso continuato dell'app indica l'accettazione delle modifiche.",
  "terms.s6.title": "6. Contatti",
  "terms.s6.body": "Per assistenza, contatta: gianni85g@hotmail.it",

  "privacy.intro":
    "La tua privacy è importante. Questa informativa spiega come Charisma gestisce i tuoi dati.",
  "privacy.s1.title": "1. Archiviazione dei dati",
  "privacy.s1.body":
    "Tutti i progressi (giorni completati, nome, avatar, abitudini, ecc.) sono memorizzati localmente sul tuo dispositivo tramite archiviazione sicura. Nessun dato viene caricato su server esterni.",
  "privacy.s2.title": "2. Informazioni personali",
  "privacy.s2.body":
    "L'app non raccoglie né trasmette le tue informazioni personali. Qualsiasi nome inserito viene memorizzato solo sul tuo dispositivo.",
  "privacy.s3.title": "3. Servizi di terze parti",
  "privacy.s3.body":
    "Charisma non utilizza strumenti di analisi, framework pubblicitari o servizi di tracciamento esterni.",
  "privacy.s4.title": "4. Eliminazione dei dati",
  "privacy.s4.body":
    "Puoi reimpostare tutti i dati memorizzati usando l'opzione «Reimposta i progressi» nella pagina Profilo.",
  "privacy.s5.title": "5. Aggiornamenti",
  "privacy.s5.body":
    "Questa informativa sulla privacy può cambiare con l'evoluzione dell'app. L'uso continuato indica l'accettazione delle modifiche.",
  "privacy.s6.title": "6. Contatti",
  "privacy.s6.body": "Per domande o dubbi, contatta: gianni85g@hotmail.it",

  "onboarding.slide1.title": "Il tuo percorso di carisma",
  "onboarding.slide1.desc":
    "In 30 giorni, costruisci la presenza calma, l'espressione chiara e la connessione reale che le persone percepiscono.",
  "onboarding.slide2.title": "Presenza, Espressione, Connessione",
  "onboarding.slide2.desc":
    "Attraversa tre fasi, ognuna costruisce lo strato successivo del tuo carisma.",
  "onboarding.slide3.title": "Cinque minuti al giorno",
  "onboarding.slide3.desc":
    "Una breve lezione e una semplice pratica ogni giorno — è così che il cambiamento si consolida.",
  "onboarding.skip": "Salta",
  "onboarding.getStarted": "Inizia",

  "habitSel.title": "Costruisci la tua pratica quotidiana",
  "habitSel.subtitle":
    "Scegli le abitudini che vuoi praticare per i prossimi 20 giorni",
  "habitSel.sectionTitle": "Abitudini di {module}",
  "habitSel.available": "{count} disponibili",
  "habitSel.selectedOne": "abitudine selezionata",
  "habitSel.selectedMany": "abitudini selezionate",
  "habitSel.adding": "Aggiunta...",
  "habitSel.addButton": "Aggiungi alla pratica quotidiana",
  "habitSel.alertSelectOne":
    "Seleziona almeno un'abitudine da aggiungere alla tua pratica.",
  "habitSel.alertSuccessOne":
    "Aggiunta {count} abitudine alla tua pratica quotidiana!",
  "habitSel.alertSuccessMany":
    "Aggiunte {count} abitudini alla tua pratica quotidiana!",
  "habitSel.alertFailed": "Impossibile aggiungere le abitudini. Riprova.",

  "tour.lesson.title": "La lezione di oggi",
  "tour.lesson.message":
    "Inizia da qui ogni giorno — una breve lezione, circa 5 minuti.",
  "tour.practice.title": "Pratica quotidiana",
  "tour.practice.message":
    "Dopo la lezione, usa una piccola pratica nella vita reale per fissare il concetto.",
  "tour.toolkit.title": "I tuoi strumenti",
  "tour.toolkit.message":
    "Gli strumenti che sblocchi restano qui. Aprili quando vuoi.",
  "tour.progress.title": "Progressi",
  "tour.progress.message":
    "Segui il tuo percorso di 30 giorni e osserva la tua crescita.",
  "tour.profile.title": "Il tuo profilo",
  "tour.profile.message":
    "Il tuo spazio per personalizzare l'app — diamo un'occhiata.",
  "tour.profileIdentity.title": "Rendilo tuo",
  "tour.profileIdentity.message":
    "Tocca l'avatar per cambiarlo e imposta il nome con cui verrai accolto.",
  "tour.language.title": "Scegli la lingua",
  "tour.language.message":
    "Cambia l'app tra inglese, italiano e francese quando vuoi.",
  "tour.skipA11y": "Salta il tour",
  "tour.prevA11y": "Passo precedente",
  "tour.nextA11y": "Passo successivo",
  "tour.finishA11y": "Termina il tour",

  "locked.title": "Lezione bloccata",
  "locked.unlocksTomorrow": "Questa lezione si sblocca domani.",
  "locked.completePrevious": "Completa prima le lezioni precedenti.",
  "locked.rhythm": "Una lezione al giorno è ciò che la rende efficace.",

  "profile.appearance": "Aspetto",
  "profile.language": "Lingua",
  "profile.reminders": "Promemoria",
  "profile.info": "Info",
  "profile.feedback": "Feedback",
  "profile.support": "Supporto",
  "profile.reset": "Reimposta",

  "profile.defaultName": "Studente di Charisma",
  "profile.levelTitle": "Liv {level} · {title}",
  "profile.dayOf": "Giorno {day} di 30",
  "profile.howTitle": "Come funziona Charisma",
  "profile.howSubtitle": "Una guida rapida — rivedi il tour quando vuoi",
  "profile.aboutTitle": "Informazioni sull'app",
  "profile.aboutSubtitle": "Cos'è questo programma e come funziona",
  "profile.rateTitle": "Valuta l'app Charisma",
  "profile.rateSubtitle": "Aiuta l'app a crescere",
  "profile.supportTitle": "Offrimi un caffè",
  "profile.supportSubtitle": "Sostieni il progetto e aiuta Charisma a crescere",
  "profile.resetTitle": "Reimposta i progressi",
  "profile.resetSubtitle": "Non può essere annullato",
  "profile.resetConfirmTitle": "Reimpostare i progressi?",
  "profile.resetConfirmBody":
    "Le tue lezioni e la tua serie verranno cancellate.",
  "profile.resetConfirm": "Reimposta",
  "profile.editName": "Modifica nome",
  "profile.namePlaceholder": "Il tuo nome",
  "profile.save": "Salva",
  "profile.chooseAvatar": "Scegli un avatar",
  "profile.remLesson": "Lezione",
  "profile.remPractice": "Pratica",
  "profile.remOff": "Disattivati",

  "appearance.system": "Sistema",
  "appearance.light": "Chiaro",
  "appearance.dark": "Scuro",

  "language.title": "Lingua dell'app",
  "language.subtitle": "Scegli la tua lingua",
  "language.modalTitle": "Lingua",

  "module.presence.name": "Presenza",
  "module.presence.subtitle": "Giorni 1–10",
  "module.expression.name": "Espressione",
  "module.expression.subtitle": "Giorni 11–20",
  "module.connection.name": "Connessione",
  "module.connection.subtitle": "Giorni 21–30",
  "module.filter.all": "Tutti",

  "lesson.day": "Giorno",
  "lesson.dayUpper": "GIORNO",
  "lesson.todaysSkill": "Abilità di oggi:",
  "lesson.complete": "{done} di {total} completati",
  "lesson.beforeRating": "Per iniziare — quanto ti senti calmo adesso?",
  "lesson.tense": "Teso",
  "lesson.calm": "Calmo",
  "lesson.learnIt": "Impara · {count} passi",
  "lesson.whyThisWorks": "Perché funziona",
  "lesson.tapToStart": "Tocca per iniziare",
  "lesson.doneTapReview": "Fatto · tocca per rivedere",
  "lesson.reinforce": "Rafforza",
  "lesson.flashcards": "Flashcard",
  "lesson.flashcardsSub": "Fissa le idee chiave",
  "lesson.quickQuiz": "Quiz veloce",
  "lesson.quizScore": "Punteggio: {score}/{total}",
  "lesson.done": "Fatto",
  "lesson.checkYourself": "Mettiti alla prova",
  "lesson.watch": "Guarda",
  "lesson.coachsVideo": "Video del coach",
  "lesson.watched": "Visto",
  "lesson.watchAndApply": "Guarda e applica",
  "lesson.noFlashcards": "Nessuna flashcard per questa lezione.",
  "lesson.noQuiz": "Nessun quiz per questa lezione.",
  "lesson.viewToolkit": "Apri gli Strumenti",
  "lesson.lockedMission":
    "Completa i passi, le flashcard, il quiz e il video per sbloccare la missione di oggi.",
  "lesson.lockedTitle": "Lezione bloccata",
  "lesson.lockedBody":
    "Questa lezione si sblocca domani. Torna allora per continuare il tuo percorso.",
  "lesson.notFound": "Lezione non trovata",

  "step.counter": "Passo {index} di {total}",
  "step.youDidThis": "L'hai fatto",
  "step.backToLesson": "Torna alla lezione",
  "step.iDidIt": "Fatto",

  "watch.intro":
    "Selezionati per questa abilità. Guardali su YouTube, poi segnali come visti per concludere il modulo.",
  "watch.noVideo": "Nessun video per questa lezione.",
  "watch.markWatched": "Segna come visto",

  "unlock.mission": "La missione di oggi",
  "unlock.lead":
    "Hai fatto il lavoro. Ecco come usarlo davvero oggi: sbloccalo per aggiungerlo alla tua giornata.",
  "unlock.claimed": "Sbloccato",
  "unlock.saving": "Salvataggio…",
  "unlock.claimFinish": "Sblocca e concludi",
  "unlock.setRatingHint":
    "Imposta la valutazione finale qui sopra per sbloccare.",

  "identity.label": "CAMBIO DI IDENTITÀ",
  "identity.aim": "L'OBIETTIVO",

  "common.xOfY": "{done} di {total}",

  "greeting.morning": "Buongiorno",
  "greeting.afternoon": "Buon pomeriggio",
  "greeting.evening": "Buonasera",
  "home.dayOf": "GIORNO {day} DI 30",
  "home.streakLabel": "serie di {count} giorni",
  "home.dailyPractice": "PRATICA QUOTIDIANA",
  "home.practiceFraming":
    "La conoscenza viene dalla lezione — la trasformazione viene dalla pratica.",
  "home.emptyPractice":
    "Completa una lezione per sbloccare le pratiche quotidiane.",
  "home.browseLibrary": "Sfoglia la libreria delle pratiche",
  "home.openTool": "Apri {tool}",
  "home.bonus.allDone": "Tutto fatto — +{points} guadagnati",
  "home.bonus.completeOne": "Completala per guadagnare +{points}",
  "home.bonus.oneLeft":
    "Ne resta una — completandole tutte e {total} guadagni +{points}",
  "home.bonus.completeAll":
    "Completale tutte e {total} per guadagnare +{points}",

  "card.points": "+{points} pt",
  "card.becoming": "STAI DIVENTANDO",
  "card.startDay": "Inizia il Giorno {day}",
  "card.dayComplete": "Giorno {day} completato",
  "card.reviewDay": "Rivedi il Giorno {day}",
  "card.upNext": "PROSSIMO",
  "card.dayNumber": "Giorno {day}",
  "card.tomorrow": "DOMANI — GIORNO {day}",
  "card.unlocksTomorrow": "Il Giorno {day} si sblocca domani.",

  "nav.home": "Home",
  "nav.toolkit": "Strumenti",
  "nav.progress": "Progressi",
  "nav.profile": "Profilo",
  "nav.yourProgress": "I tuoi progressi",
  "nav.flashcardsDay": "Flashcard • Giorno {day}",
  "nav.quizDay": "Quiz • Giorno {day}",
  "nav.todaysPractice": "Pratica di oggi",
  "nav.selectHabits": "Scegli le abitudini",
  "nav.about": "Informazioni su Charisma",
  "nav.yourToolkit": "I tuoi strumenti",
  "nav.howItWorks": "Come funziona",
  "nav.terms": "Termini di servizio",
  "nav.privacy": "Informativa sulla privacy",

  "level.1": "Radicato",
  "level.2": "Consapevole",
  "level.3": "Espressivo",
  "level.4": "Magnetico",
  "level.5": "Carismatico",

  "arc.header": "IL TUO PERCORSO DI CARISMA",
  "arc.maxLevel": "Livello massimo",
  "arc.toNextLevel": "{points} al Liv {level}",
  "arc.complete": "Completato",
  "arc.dayOfModule": "Giorno {day} di {total}",
  "arc.beginsDay": "Inizia il giorno {day}",
  "arc.opensProgress": "Apre i tuoi progressi",
  "arc.a11y":
    "Il tuo percorso di carisma. Giorno {day} di 30. Livello {level}, {title}. {caption}.",

  "progress.label": "PROGRESSI",
  "progress.journeyTitle": "Il tuo percorso di carisma",
  "progress.journeySubtitle": "Segui la tua crescita nei 30 giorni",
  "progress.dayStat": "Giorno",
  "progress.of30": "di 30",
  "progress.streak": "serie",
  "progress.best": "record",
  "progress.lessons": "Lezioni",
  "progress.search": "Cerca lezioni o numero del giorno",
  "progress.completed": "Completate",
  "progress.locked": "Bloccate",
  "progress.maxLevelReached": "Livello massimo raggiunto",
  "progress.ptsToNext": "{earned} / {span} pt al livello successivo",
  "progress.toolUnlocked": "{tool} sbloccato",
  "progress.unlocksTool": "Sblocca {tool}",
  "progress.noMatch": "Nessuna lezione corrisponde",
  "progress.tryDifferent": "Prova un modulo diverso o cancella i filtri.",
};
