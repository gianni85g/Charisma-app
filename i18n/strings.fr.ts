import type { StringTable } from "./strings.en";

/*
  French UI strings. Partial by design — any key not present here falls back to
  English (see hooks/useT.ts). Translate keys from strings.en.ts as the UI copy
  is migrated to t(). Keep the SAME meaning as the English source; no editorial
  changes.
*/
export const fr: StringTable = {
  "common.cancel": "Annuler",
  "common.close": "Fermer",
  "common.later": "Plus tard",
  "common.next": "Suivant",
  "common.ok": "OK",

  "quiz.questionOf": "Question {current} sur {total}",
  "quiz.nextQuestion": "Question suivante",
  "quiz.seeResults": "Voir les résultats",
  "quiz.complete": "Quiz terminé !",
  "quiz.resultMessage":
    "Tu as répondu correctement à {score} questions sur {total}.",
  "quiz.tryAgain": "Réessayer",
  "quiz.backToLesson": "Retour à la leçon",

  "tool.unlocked": "NOUVEL OUTIL DÉBLOQUÉ",
  "tool.added": "Ajouté à tes outils — à ouvrir quand tu veux.",

  "toolkit.available": "DISPONIBLES",
  "toolkit.upcoming": "À VENIR",
  "toolkit.emptyTitle": "Tes outils se remplissent",
  "toolkit.emptyText":
    "Termine des leçons pour débloquer des outils réutilisables. Ils s'accumuleront ici, à ouvrir quand tu veux.",
  "toolkit.unlocksDay": "Se débloque le jour {day}",
  "toolkit.lockedA11y": "{tool}, se débloque le jour {day}",

  "category.calm": "Calme",
  "category.body": "Corps",
  "category.voice": "Voix",
  "category.listening": "Écoute",
  "category.clarity": "Clarté",
  "category.connection": "Connexion",
  "category.practice": "Pratique",

  "tasks.collection": "TA COLLECTION",
  "tasks.libraryTitle": "Bibliothèque de pratiques",
  "tasks.librarySubtitle":
    "Parcours les pratiques que tu as débloquées et ajoute-les à ta routine quotidienne quand tu veux.",
  "tasks.moduleLabel": "Module",
  "tasks.categoryLabel": "Catégorie",
  "tasks.noneMatch": "Aucune pratique ne correspond à ces filtres",
  "tasks.emptyUnlock": "Termine une leçon pour débloquer ta première pratique.",
  "tasks.tryDifferent": "Essaie un autre module ou une autre catégorie.",
  "tasks.clearFilters": "Effacer les filtres",
  "tasks.addToRoutine": "Ajouter à la routine",
  "tasks.durationQuestion": "Pendant combien de jours veux-tu la pratiquer ?",
  "tasks.dayCountOne": "{count} jour",
  "tasks.dayCountMany": "{count} jours",
  "tasks.add": "Ajouter",

  "reminders.heading": "Rappels quotidiens",
  "reminders.intro":
    "Un petit rappel pour rester sur la bonne voie pendant ton parcours de 30 jours. Les rappels restent sur ton appareil — rien ne quitte ton téléphone.",
  "reminders.blocked":
    "Les notifications sont bloquées. Active-les dans les réglages de ton appareil pour recevoir les rappels.",
  "reminders.lessonTitle": "Leçon du jour",
  "reminders.lessonSubtitle": "Un rappel pour commencer la leçon du jour",
  "reminders.practiceTitle": "Pratique du jour",
  "reminders.practiceSubtitle": "Un rappel pour cocher tes habitudes",
  "reminders.footnoteOn":
    "Les rappels ignorent les jours que tu as déjà terminés et se rafraîchissent à chaque ouverture de l'app.",
  "reminders.footnoteOff": "Les deux rappels sont désactivés.",
  "reminders.time": "Heure",
  "reminders.pickTime": "Choisis une heure",
  "reminders.set": "Définir",
  "reminders.webPickerTitle": "Sélecteur d'heure",
  "reminders.webPickerBody":
    "Le sélecteur d'heure natif n'est pas disponible dans l'aperçu web. Ouvre Charisma30 sur ton téléphone pour changer l'heure du rappel.",
  "reminders.offTitle": "Les notifications sont désactivées",
  "reminders.offBody":
    "Pour recevoir les rappels, autorise les notifications pour Charisma30 dans les réglages de ton appareil.",
  "reminders.headsUp": "À noter",
  "reminders.headsUpBody":
    "Rappel défini, mais les notifications ne se déclenchent que sur ton iPhone ou ton appareil Android — pas dans l'aperçu web.",

  "profile.appearance": "Apparence",
  "profile.language": "Langue",
  "profile.reminders": "Rappels",
  "profile.info": "Infos",

  "appearance.system": "Système",
  "appearance.light": "Clair",
  "appearance.dark": "Sombre",

  "language.title": "Langue de l'app",
  "language.subtitle": "Choisissez votre langue",
  "language.modalTitle": "Langue",

  "module.presence.name": "Présence",
  "module.presence.subtitle": "Jours 1–10",
  "module.expression.name": "Expression",
  "module.expression.subtitle": "Jours 11–20",
  "module.connection.name": "Connexion",
  "module.connection.subtitle": "Jours 21–30",
  "module.filter.all": "Tous",

  "lesson.day": "Jour",
  "lesson.dayUpper": "JOUR",
  "lesson.todaysSkill": "Compétence du jour :",
  "lesson.complete": "{done} sur {total} terminés",
  "lesson.beforeRating":
    "Pour commencer — à quel point te sens-tu calme maintenant ?",
  "lesson.tense": "Tendu",
  "lesson.calm": "Calme",
  "lesson.learnIt": "Apprends · {count} étapes",
  "lesson.whyThisWorks": "Pourquoi ça marche",
  "lesson.tapToStart": "Touche pour commencer",
  "lesson.doneTapReview": "Fait · touche pour revoir",
  "lesson.reinforce": "Renforce",
  "lesson.flashcards": "Cartes mémo",
  "lesson.flashcardsSub": "Ancre les idées clés",
  "lesson.quickQuiz": "Quiz rapide",
  "lesson.quizScore": "Score : {score}/{total}",
  "lesson.done": "Fait",
  "lesson.checkYourself": "Teste-toi",
  "lesson.watch": "Regarde",
  "lesson.coachsVideo": "Vidéo du coach",
  "lesson.watched": "Vu",
  "lesson.watchAndApply": "Regarde et applique",
  "lesson.noFlashcards": "Aucune carte mémo pour cette leçon.",
  "lesson.noQuiz": "Aucun quiz pour cette leçon.",
  "lesson.viewToolkit": "Ouvrir les outils",
  "lesson.lockedMission":
    "Termine les étapes, les cartes mémo, le quiz et la vidéo pour débloquer la mission du jour.",

  "step.counter": "Étape {index} sur {total}",
  "step.youDidThis": "Tu l'as fait",
  "step.backToLesson": "Retour à la leçon",
  "step.iDidIt": "C'est fait",

  "watch.intro":
    "Sélectionnés pour cette compétence. Regarde sur YouTube, puis marque-les comme vus pour terminer ce module.",
  "watch.noVideo": "Aucune vidéo pour cette leçon.",
  "watch.markWatched": "Marquer comme vu",

  "unlock.mission": "La mission du jour",
  "unlock.lead":
    "Tu as fait le travail. Voici comment l'utiliser vraiment aujourd'hui : récupère-la pour l'ajouter à ta journée.",
  "unlock.claimed": "Récupéré",
  "unlock.saving": "Enregistrement…",
  "unlock.claimFinish": "Récupérer et terminer",
  "unlock.setRatingHint":
    "Choisis ton évaluation finale ci-dessus pour récupérer.",

  "identity.label": "CHANGEMENT D'IDENTITÉ",
  "identity.aim": "L'OBJECTIF",

  "common.xOfY": "{done} sur {total}",

  "greeting.morning": "Bonjour",
  "greeting.afternoon": "Bon après-midi",
  "greeting.evening": "Bonsoir",
  "home.dayOf": "JOUR {day} SUR 30",
  "home.streakLabel": "série de {count} jours",
  "home.dailyPractice": "PRATIQUE DU JOUR",
  "home.practiceFraming":
    "Le savoir vient de la leçon — la transformation vient de la pratique.",
  "home.emptyPractice":
    "Termine une leçon pour débloquer les pratiques du jour.",
  "home.browseLibrary": "Parcourir la bibliothèque de pratiques",
  "home.openTool": "Ouvrir {tool}",
  "home.bonus.allDone": "Tout est fait — +{points} gagnés",
  "home.bonus.completeOne": "Termine-la pour gagner +{points}",
  "home.bonus.oneLeft": "Il en reste une — les {total} rapportent +{points}",
  "home.bonus.completeAll": "Termine les {total} pour gagner +{points}",

  "card.points": "+{points} pts",
  "card.becoming": "TU DEVIENS",
  "card.startDay": "Commencer le jour {day}",
  "card.dayComplete": "Jour {day} terminé",
  "card.reviewDay": "Revoir le jour {day}",
  "card.upNext": "À SUIVRE",
  "card.dayNumber": "Jour {day}",
  "card.tomorrow": "DEMAIN — JOUR {day}",
  "card.unlocksTomorrow": "Le jour {day} se débloque demain.",

  "nav.home": "Accueil",
  "nav.toolkit": "Outils",
  "nav.progress": "Progrès",
  "nav.profile": "Profil",
  "nav.yourProgress": "Ta progression",
  "nav.flashcardsDay": "Cartes mémo • Jour {day}",
  "nav.quizDay": "Quiz • Jour {day}",
  "nav.todaysPractice": "Pratique du jour",
  "nav.selectHabits": "Choisir les habitudes",
  "nav.about": "À propos de Charisma",
  "nav.yourToolkit": "Tes outils",
  "nav.howItWorks": "Comment ça marche",
  "nav.terms": "Conditions d'utilisation",
  "nav.privacy": "Politique de confidentialité",

  "level.1": "Ancré",
  "level.2": "Conscient",
  "level.3": "Expressif",
  "level.4": "Magnétique",
  "level.5": "Charismatique",

  "arc.header": "TON PARCOURS DE CHARISME",
  "arc.maxLevel": "Niveau max",
  "arc.toNextLevel": "{points} avant le niv {level}",
  "arc.complete": "Terminé",
  "arc.dayOfModule": "Jour {day} sur {total}",
  "arc.beginsDay": "Commence le jour {day}",
  "arc.opensProgress": "Ouvre ta progression",
  "arc.a11y":
    "Ton parcours de charisme. Jour {day} sur 30. Niveau {level}, {title}. {caption}.",

  "progress.label": "PROGRÈS",
  "progress.journeyTitle": "Ton parcours de charisme",
  "progress.journeySubtitle": "Suis ta progression sur les 30 jours",
  "progress.dayStat": "Jour",
  "progress.of30": "sur 30",
  "progress.streak": "série",
  "progress.best": "record",
  "progress.lessons": "Leçons",
  "progress.search": "Rechercher une leçon ou un numéro de jour",
  "progress.completed": "Terminées",
  "progress.locked": "Verrouillées",
  "progress.maxLevelReached": "Niveau max atteint",
  "progress.ptsToNext": "{earned} / {span} pts avant le niveau suivant",
  "progress.toolUnlocked": "{tool} débloqué",
  "progress.unlocksTool": "Débloque {tool}",
};
