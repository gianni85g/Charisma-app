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
  "common.continue": "Continuer",
  "common.skip": "Passer",
  "common.done": "Terminé",
  "common.gotIt": "Compris",

  "quiz.questionOf": "Question {current} sur {total}",
  "quiz.nextQuestion": "Question suivante",
  "quiz.seeResults": "Voir les résultats",
  "quiz.complete": "Quiz terminé !",
  "quiz.resultMessage":
    "Tu as répondu correctement à {score} questions sur {total}.",
  "quiz.tryAgain": "Réessayer",
  "quiz.backToLesson": "Retour à la leçon",

  "flashcard.question": "Question",
  "flashcard.answer": "Réponse",
  "flashcard.tapReveal": "Touche pour révéler la réponse",
  "flashcard.tapQuestion": "Touche pour voir la question",

  "tool.unlocked": "NOUVEL OUTIL DÉBLOQUÉ",
  "tool.added": "Ajouté à tes outils — à ouvrir quand tu veux.",

  "tool.begin": "Commencer",
  "tool.stop": "Arrêter",
  "tool.finish": "Terminer",
  "tool.breatheIn": "Inspire",
  "tool.breatheOut": "Expire",
  "tool.breathReset": "Bien — te voilà recentré",
  "tool.breathHint": "Inspire {in}, expire {out}",
  "tool.groundReset": "Bien — te voilà ancré",
  "tool.groundIntro":
    "Choisis un reset pour quand tu te sens anxieux, tendu ou débordé.",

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

  "completion.finalTitle": "Tu l'as fait",
  "completion.finalStreak": "Ton parcours de 30 jours est terminé.",
  "completion.finalIdentity": "Tu es maintenant {title}",
  "completion.finalQuote":
    "Tu voulais arrêter de jouer le charisme pour commencer à le vivre. La pratique t'appartient désormais.",
  "completion.dayComplete": "Jour {day} terminé !",
  "completion.practicesAdded": "Pratiques du jour ajoutées.",
  "completion.youTrained": "Tu as travaillé : {skill}",
  "completion.becoming": "QUI TU DEVIENS",
  "completion.lift": "Tu t'es senti {before} → {after} aujourd'hui · +{delta}",
  "completion.upNext": "À SUIVRE · JOUR {day}",

  "levelUp.title": "Niveau supérieur !",
  "levelUp.subtitle": "Continue à être présent — ta présence évolue.",

  "celebration.title": "Pratique du jour terminée !",
  "celebration.points": "+10 Charisme",
  "celebration.subtitle":
    "Tu étais là aujourd'hui. Continue à bâtir l'habitude.",

  "journey.kicker": "PARCOURS TERMINÉ",
  "journey.title": "Les 30 jours, terminés.",
  "journey.levelLine": "Tu es maintenant Niv {level} · {title}",
  "journey.body":
    "Tu as arrêté de jouer le charisme pour commencer à le vivre. La pratique t'appartient.",
  "journey.review": "Revis ton parcours",

  "howItWorks.intro":
    "Charisma est un programme de 30 jours. Un peu chaque jour construit une vraie présence, expression et connexion. Voici comment les pièces s'assemblent.",
  "howItWorks.lesson.title": "Leçon du jour",
  "howItWorks.lesson.body":
    "Chaque jour débloque une courte leçon — environ 5 minutes. Elle enseigne la compétence du jour.",
  "howItWorks.practice.title": "Pratique du jour",
  "howItWorks.practice.body":
    "Après la leçon, une petite pratique quotidienne transforme ce que tu as appris en habitude.",
  "howItWorks.toolkit.title": "Outils",
  "howItWorks.toolkit.body":
    "Certaines leçons débloquent des outils que tu gardes. Ouvre-les quand tu veux depuis l'onglet Outils.",
  "howItWorks.progress.title": "Progrès",
  "howItWorks.progress.body":
    "Suis ton parcours de 30 jours et observe ta progression dans l'onglet Progrès.",
  "howItWorks.profile.title": "Profil",
  "howItWorks.profile.body":
    "Définis ton avatar et un rappel quotidien dans le Profil pour que la pratique devienne une habitude.",
  "howItWorks.afterTitle": "Après une leçon",
  "howItWorks.afterBody":
    "Tu peux débloquer un outil, la leçon de demain s'ouvre, et ta série et ta progression se mettent à jour.",
  "howItWorks.replayTour": "Revoir la visite guidée",

  "about.desc":
    "Charisma est un parcours structuré de 30 jours conçu pour t'aider à développer présence, confiance, intelligence émotionnelle et maîtrise de la communication à travers des leçons et des exercices quotidiens. Il se déroule en trois étapes — Présence, Expression et Connexion.",
  "about.community": "Communauté",
  "about.legal": "Mentions légales",
  "about.sendFeedback": "Envoyer un retour",
  "about.followX": "Suivre sur X",
  "about.shareApp": "Partager l'app",
  "about.shareMessage":
    "Découvre Charisma — l'entraînement de 30 jours pour élever ta présence et ta communication.",
  "about.version": "Charisma v{version}",

  "terms.intro":
    "Bienvenue sur Charisma. En utilisant cette application, tu acceptes de suivre les règles et les consignes décrites ci-dessous.",
  "terms.s1.title": "1. Utilisation de l'app",
  "terms.s1.body":
    "Cette app est destinée au développement personnel et à des fins éducatives. Tu ne peux pas copier, revendre ou distribuer le contenu sans autorisation.",
  "terms.s2.title": "2. Aucune garantie",
  "terms.s2.body":
    "Bien que Charisma propose un entraînement structuré, les résultats varient selon les personnes. Nous ne garantissons pas de résultats précis en matière de confiance, de communication ou de développement personnel.",
  "terms.s3.title": "3. Responsabilité de l'utilisateur",
  "terms.s3.body":
    "Tu es responsable de tes actions, de tes décisions et de ton bien-être. Utilise toujours les techniques dans des contextes sûrs et respectueux.",
  "terms.s4.title": "4. Données et confidentialité",
  "terms.s4.body":
    "Cette app stocke les données de progression localement sur ton appareil. Aucune information personnelle n'est partagée sauf indication explicite.",
  "terms.s5.title": "5. Modifications des conditions",
  "terms.s5.body":
    "Ces conditions peuvent être mises à jour périodiquement. Ton utilisation continue de l'app vaut acceptation des modifications.",
  "terms.s6.title": "6. Contact",
  "terms.s6.body": "Pour toute assistance, contacte : gianni85g@hotmail.it",

  "privacy.intro":
    "Ta vie privée est importante. Cette politique explique comment Charisma traite tes données.",
  "privacy.s1.title": "1. Stockage des données",
  "privacy.s1.body":
    "Toute la progression (jours terminés, nom, avatar, habitudes, etc.) est stockée localement sur ton appareil via un stockage sécurisé. Aucune donnée n'est envoyée vers des serveurs externes.",
  "privacy.s2.title": "2. Informations personnelles",
  "privacy.s2.body":
    "L'app ne collecte ni ne transmet tes informations personnelles. Tout nom que tu saisis est stocké uniquement sur ton appareil.",
  "privacy.s3.title": "3. Services tiers",
  "privacy.s3.body":
    "Charisma n'utilise pas d'outils d'analyse, de frameworks publicitaires ni de services de suivi externes.",
  "privacy.s4.title": "4. Suppression des données",
  "privacy.s4.body":
    "Tu peux réinitialiser toutes les données stockées via l'option « Réinitialiser la progression » dans la page Profil.",
  "privacy.s5.title": "5. Mises à jour",
  "privacy.s5.body":
    "Cette politique de confidentialité peut évoluer avec l'app. L'utilisation continue vaut acceptation des modifications.",
  "privacy.s6.title": "6. Contact",
  "privacy.s6.body":
    "Pour toute question ou préoccupation, contacte : gianni85g@hotmail.it",

  "onboarding.slide1.title": "Ton parcours de charisme",
  "onboarding.slide1.desc":
    "En 30 jours, développe la présence calme, l'expression claire et la connexion réelle que les gens ressentent.",
  "onboarding.slide2.title": "Présence, Expression, Connexion",
  "onboarding.slide2.desc":
    "Traverse trois étapes, chacune construisant la couche suivante de ton charisme.",
  "onboarding.slide3.title": "Cinq minutes par jour",
  "onboarding.slide3.desc":
    "Une courte leçon et une pratique simple chaque jour — c'est ainsi que le changement s'installe.",
  "onboarding.skip": "Passer",
  "onboarding.getStarted": "Commencer",

  "habitSel.title": "Construis ta pratique quotidienne",
  "habitSel.subtitle":
    "Choisis les habitudes que tu veux pratiquer pendant les 20 prochains jours",
  "habitSel.sectionTitle": "Habitudes · {module}",
  "habitSel.available": "{count} disponibles",
  "habitSel.selectedOne": "habitude sélectionnée",
  "habitSel.selectedMany": "habitudes sélectionnées",
  "habitSel.adding": "Ajout...",
  "habitSel.addButton": "Ajouter à la pratique quotidienne",
  "habitSel.alertSelectOne":
    "Sélectionne au moins une habitude à ajouter à ta pratique.",
  "habitSel.alertSuccessOne":
    "{count} habitude ajoutée à ta pratique quotidienne !",
  "habitSel.alertSuccessMany":
    "{count} habitudes ajoutées à ta pratique quotidienne !",
  "habitSel.alertFailed": "Impossible d'ajouter les habitudes. Réessaie.",

  "tour.lesson.title": "La leçon du jour",
  "tour.lesson.message":
    "Commence ici chaque jour — une courte leçon, environ 5 minutes.",
  "tour.practice.title": "Pratique du jour",
  "tour.practice.message":
    "Après la leçon, utilise une petite pratique dans la vraie vie pour ancrer le concept.",
  "tour.toolkit.title": "Tes outils",
  "tour.toolkit.message":
    "Les outils que tu débloques restent ici. Ouvre-les quand tu veux.",
  "tour.progress.title": "Progrès",
  "tour.progress.message":
    "Suis ton parcours de 30 jours et observe ta progression.",
  "tour.profile.title": "Ton profil",
  "tour.profile.message": "Ton espace pour personnaliser l'app — allons-y.",
  "tour.profileIdentity.title": "Personnalise-le",
  "tour.profileIdentity.message":
    "Touche ton avatar pour le changer et choisis le nom qui t'accueillera.",
  "tour.language.title": "Choisis ta langue",
  "tour.language.message":
    "Passe l'app en anglais, italien ou français quand tu veux.",
  "tour.skipA11y": "Passer la visite",
  "tour.prevA11y": "Étape précédente",
  "tour.nextA11y": "Étape suivante",
  "tour.finishA11y": "Terminer la visite",

  "locked.title": "Leçon verrouillée",
  "locked.unlocksTomorrow": "Cette leçon se débloque demain.",
  "locked.completePrevious": "Termine d'abord les leçons précédentes.",
  "locked.rhythm": "Une leçon par jour, c'est ce qui ancre les choses.",

  "profile.appearance": "Apparence",
  "profile.language": "Langue",
  "profile.reminders": "Rappels",
  "profile.info": "Infos",
  "profile.feedback": "Retour",
  "profile.support": "Soutien",
  "profile.reset": "Réinitialiser",

  "profile.defaultName": "Apprenti Charisma",
  "profile.levelTitle": "Niv {level} · {title}",
  "profile.dayOf": "Jour {day} sur 30",
  "profile.howTitle": "Comment fonctionne Charisma",
  "profile.howSubtitle": "Un guide rapide — revois la visite quand tu veux",
  "profile.aboutTitle": "À propos de l'app",
  "profile.aboutSubtitle": "Ce qu'est ce programme et comment il fonctionne",
  "profile.rateTitle": "Noter l'app Charisma",
  "profile.rateSubtitle": "Ça aide l'app à grandir",
  "profile.supportTitle": "Offre-moi un café",
  "profile.supportSubtitle": "Soutiens le projet et aide Charisma à grandir",
  "profile.resetTitle": "Réinitialiser la progression",
  "profile.resetSubtitle": "Cette action est irréversible",
  "profile.resetConfirmTitle": "Réinitialiser la progression ?",
  "profile.resetConfirmBody": "Tes leçons et ta série seront effacées.",
  "profile.resetConfirm": "Réinitialiser",
  "profile.editName": "Modifier le nom",
  "profile.namePlaceholder": "Ton nom",
  "profile.save": "Enregistrer",
  "profile.chooseAvatar": "Choisis un avatar",
  "profile.remLesson": "Leçon",
  "profile.remPractice": "Pratique",
  "profile.remOff": "Désactivés",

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
  "lesson.lockedTitle": "Leçon verrouillée",
  "lesson.lockedBody":
    "Cette leçon se débloque demain. Reviens à ce moment-là pour continuer ton parcours.",
  "lesson.notFound": "Leçon introuvable",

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
  "progress.noMatch": "Aucune leçon ne correspond",
  "progress.tryDifferent": "Essaie un autre module ou efface tes filtres.",
};
