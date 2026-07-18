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

  "quiz.questionOf": "Domanda {current} di {total}",
  "quiz.nextQuestion": "Domanda successiva",
  "quiz.seeResults": "Vedi i risultati",
  "quiz.complete": "Quiz completato!",
  "quiz.resultMessage":
    "Hai risposto correttamente a {score} domande su {total}.",
  "quiz.tryAgain": "Riprova",
  "quiz.backToLesson": "Torna alla lezione",

  "tool.unlocked": "NUOVO STRUMENTO SBLOCCATO",
  "tool.added": "Aggiunto ai tuoi Strumenti — puoi aprirlo quando vuoi.",

  "profile.appearance": "Aspetto",
  "profile.language": "Lingua",
  "profile.reminders": "Promemoria",
  "profile.info": "Info",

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
};
