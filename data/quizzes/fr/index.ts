import type { QuizQuestion } from "@/data/lessons/types";

/*
  French quiz overrides, keyed by day. Partial by design: any day not present
  falls back to English (see getQuizForLesson in ../index.ts). Add translated
  quizzes per day as content lands.
*/
export const QUIZZES_FR: Partial<Record<number, QuizQuestion[]>> = {
  1: [
    {
      id: 1,
      question: "Quel comportement montre le mieux la présence ?",
      options: [
        "Préparer ta réponse pendant que quelqu'un parle",
        "Essayer de paraître sûr de toi",
        "Accorder toute ton attention à la personne qui parle",
        "Éviter le contact visuel",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Le but principal du Calme du matin est de :",
      options: [
        "Augmenter la productivité",
        "Créer une base calme pour la journée",
        "Améliorer la technique de respiration",
        "Se réveiller plus vite",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "De quoi la Pause Puissante t'aide-t-elle à sortir ?",
      options: [
        "Du stress à la détente",
        "De la confiance au calme",
        "Du réactif à l'intentionnel",
        "Du silence à la parole",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "La Pause Puissante est la plus utile quand tu :",
      options: [
        "Ressens l'envie de couper la parole ou de te précipiter",
        "Es déjà calme",
        "Veux parler plus vite",
        "Te sens désengagé",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question:
        "Pourquoi les ancrages d'habitude quotidiens sont-ils efficaces ?",
      options: [
        "Ils améliorent la mémoire",
        "Ils suppriment le besoin de conscience",
        "Ils relient la présence aux gestes quotidiens",
        "Ils te font paraître sûr de toi",
      ],
      correctAnswer: 2,
    },
  ],
  2: [
    {
      id: 1,
      question: "Quelle expression du visage signale le mieux la chaleur ?",
      options: [
        "Un sourire crispé, mâchoire serrée",
        "Un visage vide, sans émotion",
        "Un visage détendu au regard doux",
        "Éviter toute expression",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Le but principal du visage neutre et détendu est de :",
      options: [
        "Paraître séduisant",
        "S'entraîner à jouer l'assurance",
        "Paraître calme et abordable entre les expressions",
        "Contrôler ses émotions",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Un rythme naturel de contact visuel signifie que tu devrais :",
      options: [
        "Maintenir un contact visuel constant",
        "Éviter le contact visuel en parlant",
        "Regarder 2 à 5 secondes, couper brièvement, puis revenir",
        "Ne regarder qu'en écoutant",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Si le contact visuel devient intense, que devrais-tu faire ?",
      options: [
        "Sourire davantage",
        "Parler plus vite",
        "Détourner brièvement le regard, respirer, détendre les yeux, puis revenir",
        "Éviter complètement le contact visuel",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question:
        "Pourquoi s'entraîner à la chaleur dans des interactions sans enjeu ?",
      options: [
        "Pour impressionner des inconnus",
        "Pour rendre la chaleur automatique et naturelle",
        "Pour contrôler les conversations",
        "Pour tester les réactions des gens",
      ],
      correctAnswer: 1,
    },
  ],
  3: [
    {
      id: 1,
      question: "Quelle posture paraît calme et stable ?",
      options: [
        "Épaules voûtées, tête baissée",
        "Posture droite, épaules détendues et poitrine ouverte",
        "Penché en arrière, bras croisés",
        "Regarder le sol en marchant",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "En entrant dans une pièce, tu devrais :",
      options: [
        "Entrer rapidement",
        "Regarder ton téléphone",
        "Faire une pause, respirer et entrer calmement",
        "Croiser les bras",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Un léger penchant en avant, une fois assis, montre :",
      options: [
        "De la nervosité",
        "De l'intérêt et de l'attention",
        "De l'inconfort",
        "De l'impatience",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question:
        "Pourquoi des mains visibles sont-elles utiles une fois assis ?",
      options: [
        "Elles te font paraître occupé",
        "Elles montrent l'ouverture et l'aisance",
        "Elles réduisent les mouvements",
        "Elles te font paraître plus fort",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Quand devrais-tu utiliser le reset de 10 secondes ?",
      options: [
        "Seulement le matin",
        "Avant une réunion, pendant une conversation et en entrant dans une pièce",
        "Seulement quand tu es nerveux",
        "Après la fin d'une réunion",
      ],
      correctAnswer: 1,
    },
  ],
  4: [
    {
      id: 1,
      question: "L'immobilité sert ton message parce qu'elle :",
      options: [
        "Te rend plus fort en voix",
        "Réduit la distraction",
        "Accélère la parole",
        "Ajoute plus de mouvement",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Une position de repos t'aide à :",
      options: [
        "Gesticuler davantage",
        "Remplacer ton tic principal",
        "Bouger plus vite",
        "Cacher tes mains",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Les points d'appui aident à créer :",
      options: [
        "De l'instabilité",
        "Plus de mouvement",
        "Du calme avant l'agitation",
        "Plus d'énergie",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Des gestes clairs, ça veut dire :",
      options: [
        "Un seul geste clair par point",
        "Beaucoup de gestes",
        "Aucun geste",
        "Des gestes rapides",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Quel est le bon ordre ?",
      options: [
        "Parler → Bouger → Pause",
        "Bouger → Pause → Parler",
        "Pause → Parler → Bouger",
        "Bouger et parler en même temps",
      ],
      correctAnswer: 1,
    },
  ],
  5: [
    {
      id: 1,
      question: "Sur quoi le reset 5-4-3-2-1 se concentre-t-il ?",
      options: [
        "Les souvenirs",
        "Les projets futurs",
        "Tes sens",
        "La résolution de problèmes",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Quel est le but du relâchement musculaire ?",
      options: [
        "Augmenter l'énergie",
        "Aider le corps à se détendre",
        "Parler plus fort",
        "Penser plus vite",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi nommer une émotion aide-t-il ?",
      options: [
        "Ça rend l'émotion plus forte",
        "Ça t'aide à réagir plus vite",
        "Ça rend l'émotion plus claire",
        "Ça cache l'émotion",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Que signifie STOP ?",
      options: [
        "S'asseoir, Réfléchir, Observer, Exécuter",
        "Stop, Respirer, Observer, Poursuivre",
        "Ralentir, Parler, Organiser, Pause",
        "Se lever, Tourner, Ouvrir, Présenter",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Pourquoi une présence calme inspire-t-elle la confiance ?",
      options: [
        "Elle montre la maîtrise et la stabilité",
        "Elle augmente la vitesse",
        "Elle évite le silence",
        "Elle impressionne les gens",
      ],
      correctAnswer: 0,
    },
  ],
  6: [
    {
      id: 1,
      question: "Parler sur le souffle t'aide à éviter de sonner :",
      options: ["Assuré", "Clair", "Précipité", "Calme"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Ralentir un peu améliore :",
      options: [
        "Le volume",
        "La clarté",
        "Le vocabulaire",
        "La hauteur de la voix",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Des fins de phrase claires te font sonner :",
      options: ["Peu sûr", "Interrogatif", "Certain", "Plus rapide"],
      correctAnswer: 2,
    },
    {
      id: 4,
      question:
        "Les mots de remplissage affaiblissent ton message parce qu'ils :",
      options: [
        "Ajoutent de la clarté",
        "Augmentent l'énergie",
        "Créent du bruit en plus",
        "Renforcent l'autorité",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Une courte pause peut signaler :",
      options: [
        "De la confusion",
        "De l'assurance",
        "De la nervosité",
        "De la faiblesse",
      ],
      correctAnswer: 1,
    },
  ],
  7: [
    {
      id: 1,
      question: "Faire face directement à quelqu'un peut paraître :",
      options: ["Reposant", "Collaboratif", "Confrontant", "Neutre"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Qu'est-ce qui crée une distance subtile ?",
      options: [
        "Le contact visuel",
        "Une posture ouverte",
        "Des objets devant ton corps",
        "Le sourire",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Un léger penchant en avant montre :",
      options: [
        "De l'inconfort",
        "De l'assurance",
        "De l'attention",
        "De la distance",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Si quelqu'un se recule, tu devrais :",
      options: [
        "Te rapprocher",
        "Ne rien changer",
        "Laisser plus d'espace",
        "Détourner le regard",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Un bon usage de l'espace paraît :",
      options: ["Dominant", "Envahissant", "Ouvert et confortable", "Rigide"],
      correctAnswer: 2,
    },
  ],
  8: [
    {
      id: 1,
      question: "Que vient-il en premier dans la boucle d'écoute ?",
      options: [
        "Donner des conseils",
        "Reformuler ce que tu as entendu",
        "Poser beaucoup de questions",
        "Partager ton histoire",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce que la courte pause t'aide à éviter ?",
      options: ["Le silence", "L'écoute", "D'interrompre", "Le contact visuel"],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Pourquoi nommer les émotions ?",
      options: [
        "Pour paraître intelligent",
        "Pour terminer la conversation",
        "Pour aider la personne à se sentir comprise",
        "Pour donner des conseils",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Qu'est-ce qu'il faut éviter sauf si on te le demande ?",
      options: [
        "Écouter",
        "Résumer",
        "Donner des conseils",
        "Poser des questions",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Quelle question favorise l'écoute active ?",
      options: [
        "Pourquoi ne l'as-tu pas réglé ?",
        "Tu es sûr ?",
        "Qu'est-ce qui te pèse le plus en ce moment ?",
        "L'as-tu mal fait ?",
      ],
      correctAnswer: 2,
    },
  ],
  9: [
    {
      id: 1,
      question: "Qu'est-ce qui rend le miroir naturel ?",
      options: [
        "Tout copier tout de suite",
        "Refléter un petit signal après un court délai",
        "Utiliser des gestes plus grands",
        "Parler davantage",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Que devrais-tu refléter en premier ?",
      options: [
        "Tout à la fois",
        "Un petit signal corporel ou vocal",
        "Seulement l'expression du visage",
        "Seulement les gestes des mains",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Si le miroir paraît faux, tu devrais :",
      options: [
        "Refléter plus vite",
        "Utiliser plus de signaux",
        "Le garder plus petit",
        "Te pencher plus près",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Que peut inclure le fait de refléter le style de voix ?",
      options: [
        "Le rythme ou le ton",
        "Seulement le volume",
        "Seulement le silence",
        "Seulement la vitesse",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Le miroir naturel aide les gens à se sentir :",
      options: ["Sous pression", "Jugés", "Plus à l'aise", "Confus"],
      correctAnswer: 2,
    },
  ],
  10: [
    {
      id: 1,
      question: "Qu'est-ce qui t'aide à rester régulier ?",
      options: ["Parler davantage", "Un rituel", "La vitesse", "L'assurance"],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Quelle est la première étape du rituel ?",
      options: ["Le focus", "Le souffle", "Parler", "La pause"],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Comment sais-tu que ton rituel fonctionne ?",
      options: [
        "En y pensant",
        "En l'utilisant dans de vraies situations",
        "En le lisant",
        "En regardant des vidéos",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Qu'est-ce que le reset empêche ?",
      options: ["L'assurance", "La tension restante", "De parler", "D'écouter"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Pourquoi choisir une seule compétence à travailler ?",
      options: [
        "Pour faire plusieurs choses à la fois",
        "Pour éviter de progresser",
        "Pour progresser plus vite",
        "Pour simplifier le code",
      ],
      correctAnswer: 2,
    },
  ],
  11: [
    {
      id: 1,
      question: "Parler plus doucement sur un point important peut :",
      options: [
        "Affaiblir le message",
        "Faire écouter les gens plus attentivement",
        "Te faire sonner plus rapide",
        "Supprimer l'émotion",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Si ta voix ne change pas, elle peut sonner :",
      options: ["Chaleureuse", "Calme", "Plate", "Claire"],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Un rythme court sonne souvent :",
      options: [
        "Clair et fort",
        "Doux et silencieux",
        "Long et lent",
        "Plat et faible",
      ],
      correctAnswer: 0,
    },
    {
      id: 4,
      question: "Que devrais-tu faire d'un mot important ?",
      options: [
        "L'ignorer",
        "Le dire plus vite",
        "Le faire ressortir",
        "Le supprimer",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "La variété vocale aide ta voix à sonner :",
      options: [
        "Plus claire et plus vivante",
        "Plus confuse",
        "Plus silencieuse",
        "Plus précipitée",
      ],
      correctAnswer: 0,
    },
  ],
  12: [
    {
      id: 1,
      question: "À quoi sert une micro-pause ?",
      options: [
        "Parler plus vite",
        "Une parole plus lente et plus claire",
        "Plus de volume",
        "Des phrases plus longues",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Quand devrais-tu utiliser une pause d'impact ?",
      options: [
        "Avant une phrase importante",
        "Après chaque mot",
        "Seulement à la fin",
        "Jamais",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "Par quoi remplacer les mots de remplissage ?",
      options: [
        "Plus de mots",
        "Une courte pause",
        "Une voix plus forte",
        "Un débit plus rapide",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Pourquoi utiliser des phrases courtes ?",
      options: [
        "Pour paraître dramatique",
        "Pour réduire la clarté",
        "Pour rendre les idées plus faciles à transmettre",
        "Pour parler plus longtemps",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Le silence dans la parole peut te faire paraître :",
      options: [
        "Plus précipité",
        "Plus calme et plus clair",
        "Plus nerveux",
        "Plus confus",
      ],
      correctAnswer: 1,
    },
  ],
  13: [
    {
      id: 1,
      question: "Où la plupart des gestes devraient-ils rester ?",
      options: [
        "Au-dessus des épaules",
        "Dans l'espace de la taille à la poitrine",
        "Derrière le dos",
        "À n'importe quelle hauteur",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question:
        "Que peuvent faire paraître des paumes ouvertes à ton message ?",
      options: [
        "Plus doux et plus digne de confiance",
        "Plus rapide et plus fort",
        "Plus secret",
        "Plus agressif",
      ],
      correctAnswer: 0,
    },
    {
      id: 3,
      question: "Quel geste convient le mieux à une liste ?",
      options: [
        "Pointer brusquement",
        "Croiser les bras",
        "Compter sur ses doigts",
        "Les mains derrière le dos",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Que devrais-tu faire après un geste ?",
      options: [
        "Continuer à bouger tes mains",
        "Lever tes mains plus haut",
        "Revenir à une position de repos calme",
        "Cacher tes mains",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Un bon langage corporel aide ton message à paraître :",
      options: [
        "Plus clair et plus facile à croire",
        "Plus confus",
        "Plus précipité",
        "Moins important",
      ],
      correctAnswer: 0,
    },
  ],
  14: [
    {
      id: 1,
      question:
        "Que devrais-tu faire après avoir entendu plusieurs fils possibles ?",
      options: [
        "Les utiliser tous",
        "En choisir un et continuer là-dessus",
        "Changer de sujet",
        "Ne rien dire",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "À quoi sert de faire écho à un mot clé ?",
      options: [
        "Terminer la conversation",
        "Faire dire plus à l'autre",
        "Changer de sujet",
        "Te faire paraître plus intelligent",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi partager brièvement ?",
      options: [
        "Pour monopoliser la conversation",
        "Pour paraître impressionnant",
        "Pour garder la conversation équilibrée",
        "Pour éviter d'écouter",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Qu'est-ce qui peut aider à relancer un moment de calme ?",
      options: [
        "Une blague au hasard",
        "Une observation simple",
        "Parler plus vite",
        "Ignorer le silence",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Une bonne fluidité de conversation paraît :",
      options: ["Forcée", "Lourde", "Facile et naturelle", "Très planifiée"],
      correctAnswer: 2,
    },
  ],
  15: [
    {
      id: 1,
      question: "Quel type d'honnêteté convient le mieux à cette leçon ?",
      options: [
        "Un trop-partage lourd",
        "Une honnêteté calme et simple",
        "Ne rien dire de personnel",
        "Essayer d'impressionner",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Pourquoi adapter le niveau de partage ?",
      options: [
        "Pour contrôler les gens",
        "Parce que la confiance se construit par étapes",
        "Pour paraître profond",
        "Pour éviter l'honnêteté",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Qu'est-ce qui rend une histoire personnelle équilibrée ?",
      options: [
        "Ne parler que du problème",
        "Parler du problème et de ce que tu as fait",
        "La rendre dramatique",
        "La rendre très longue",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question:
        "Que devrais-tu faire avant de partager quelque chose de personnel ?",
      options: [
        "Parler plus vite",
        "Faire une pause et vérifier pourquoi",
        "Tout dire",
        "Changer de sujet",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Une petite honnêteté peut aider les gens à se sentir :",
      options: [
        "Sous pression",
        "Jugés",
        "Plus en sécurité et plus connectés",
        "Confus",
      ],
      correctAnswer: 2,
    },
  ],
  16: [
    {
      id: 1,
      question: "Qu'est-ce qui aide les gens à suivre ton message plus vite ?",
      options: [
        "Plus de contexte",
        "Une structure claire",
        "Des explications plus longues",
        "Plus de détails d'abord",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce qui devrait venir en premier ?",
      options: [
        "Des détails en plus",
        "Le point principal",
        "Une longue histoire",
        "Une excuse",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi devrais-tu éliminer le superflu ?",
      options: [
        "Pour paraître formel",
        "Pour rendre ton point plus facile à suivre",
        "Pour parler plus longtemps",
        "Pour éviter la structure",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Qu'est-ce qui peut aider dans un compte rendu écrit ?",
      options: [
        "Mettre le message clé en premier",
        "Cacher le point à la fin",
        "Ajouter plus de contexte d'abord",
        "Utiliser des phrases plus longues",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Une parole claire et efficace paraît :",
      options: ["Confuse", "Indirecte", "Facile à suivre", "Très technique"],
      correctAnswer: 2,
    },
  ],
  17: [
    {
      id: 1,
      question: "Qu'est-ce qui aide une histoire à rester facile à suivre ?",
      options: [
        "Plus de contexte",
        "Une structure courte et claire",
        "Plus de détails secondaires",
        "Parler plus longtemps",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce qui devrait venir après la difficulté ?",
      options: [
        "Une introduction plus longue",
        "La solution",
        "Un deuxième problème",
        "Plus de détails",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi commencer par la curiosité ?",
      options: [
        "Pour semer la confusion",
        "Pour leur donner envie d'entendre la suite",
        "Pour paraître dramatique",
        "Pour éviter le point",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "À quoi sert un seul résultat clair ?",
      options: [
        "Rend l'histoire plus longue",
        "Rend l'histoire plus crédible",
        "Supprime le point",
        "Ajoute de la confusion",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Qu'ajoutent « mais » et « donc » ?",
      options: [
        "Des détails en plus",
        "Du mouvement",
        "De la confusion",
        "Un ton formel",
      ],
      correctAnswer: 1,
    },
  ],
  18: [
    {
      id: 1,
      question: "Qu'est-ce qui rend un message plus facile à croire ?",
      options: [
        "Un langage vague",
        "Un langage précis",
        "De longues explications",
        "De grandes affirmations",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce qui devrait venir après la preuve ?",
      options: [
        "Une longue histoire",
        "Le risque",
        "Une blague",
        "Des détails en plus",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi devrais-tu nommer le risque calmement ?",
      options: [
        "Pour créer du drame",
        "Pour accuser les gens",
        "Pour garder la conversation stable",
        "Pour paraître formel",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Qu'est-ce qui rend une étape suivante claire ?",
      options: [
        "Dire l'action, qui et quand",
        "Le dire vaguement",
        "Le laisser ouvert",
        "Ne mentionner que le problème",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Une parole claire et crédible paraît :",
      options: ["Abstraite", "Dramatique", "Ancrée et crédible", "Confuse"],
      correctAnswer: 2,
    },
  ],
  19: [
    {
      id: 1,
      question:
        "Que devrais-tu faire vers le début d'une conversation de groupe ?",
      options: [
        "Attendre et voir",
        "Nommer l'objectif",
        "Commencer par les détails",
        "Laisser les gens deviner",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Pourquoi montrer le chemin ?",
      options: [
        "Pour paraître formel",
        "Pour rendre la conversation plus facile à suivre",
        "Pour parler plus longtemps",
        "Pour contrôler les gens",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Que devrais-tu faire quand la conversation s'égare ?",
      options: [
        "L'ignorer",
        "Interrompre brusquement",
        "Ramener le groupe calmement",
        "Changer de sujet",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Que devrait-il se passer à la fin ?",
      options: [
        "Un nouveau sujet",
        "Un résultat clair",
        "Plus de contexte",
        "Une blague",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Une direction de groupe forte paraît :",
      options: ["Autoritaire", "Confuse", "Calme et claire", "Passive"],
      correctAnswer: 2,
    },
  ],
  20: [
    {
      id: 1,
      question: "Qu'est-ce qui t'aide à progresser plus vite ?",
      options: [
        "Tout utiliser à la fois",
        "Connaître tes points forts et tes points faibles",
        "Ignorer les points faibles",
        "Ne pratiquer que la théorie",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Quelle est une bonne stratégie d'intégration ?",
      options: [
        "N'utiliser que des compétences faibles",
        "Utiliser une compétence forte et une faible",
        "Éviter les conversations",
        "Utiliser toutes les compétences à la fois",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Que devrais-tu faire d'abord face à l'opposition ?",
      options: [
        "Interrompre",
        "Parler plus vite",
        "Faire une pause",
        "Changer de sujet",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Pourquoi choisir une seule compétence à travailler ?",
      options: [
        "Pour éviter l'effort",
        "Pour améliorer une chose clairement",
        "Pour mieux sonner instantanément",
        "Pour simplifier la réflexion",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "L'expression intégrée signifie :",
      options: [
        "Bien utiliser une seule compétence",
        "Utiliser plusieurs compétences ensemble",
        "Parler plus fort",
        "Parler plus longtemps",
      ],
      correctAnswer: 1,
    },
  ],
  21: [
    {
      id: 1,
      question: "Qu'est-ce qui peut t'aider à remarquer l'émotion ?",
      options: [
        "N'écouter que les faits",
        "Observer le ton et le rythme",
        "Parler plus vite",
        "Donner des conseils rapidement",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Que devrais-tu faire après avoir reformulé ?",
      options: [
        "Changer de sujet",
        "Poser une question ouverte",
        "Donner des conseils",
        "Raconter ton histoire",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Quel signal corporel peut soutenir l'écoute ?",
      options: [
        "Les bras croisés",
        "Détourner souvent le regard",
        "Un visage doux et un léger penchant",
        "Des gestes rapides",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Pourquoi utiliser la pause de 2 secondes ?",
      options: [
        "Pour paraître formel",
        "Pour approfondir la conversation",
        "Pour terminer la conversation",
        "Pour préparer des conseils",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "L'écoute empathique aide les gens à se sentir :",
      options: [
        "Pressés",
        "Corrigés",
        "Entendus et en sécurité",
        "Sous pression",
      ],
      correctAnswer: 2,
    },
  ],
  22: [
    {
      id: 1,
      question: "Que devrais-tu remarquer en plus des mots ?",
      options: [
        "Seulement les faits",
        "Le ton et le corps",
        "Seulement le contact visuel",
        "Seulement le silence",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question:
        "Qu'est-ce qui peut t'aider à entrer dans une pièce plus en douceur ?",
      options: [
        "Parler en premier",
        "Lire le ton émotionnel de la pièce",
        "Parler plus fort",
        "Ignorer l'ambiance",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Qu'est-ce qu'un décalage ?",
      options: [
        "Un accord clair",
        "Des mots et des signaux qui ne s'accordent pas",
        "Une longue pause",
        "Une opinion forte",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Comment devrais-tu répondre quand tu remarques une tension ?",
      options: [
        "Insister davantage",
        "L'ignorer",
        "Répondre avec douceur",
        "Changer de sujet rapidement",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Lire les signaux sociaux t'aide à :",
      options: [
        "Suranalyser les gens",
        "Remarquer ce qui est vraiment là",
        "Contrôler la pièce",
        "Éviter d'écouter",
      ],
      correctAnswer: 1,
    },
  ],
  23: [
    {
      id: 1,
      question: "Quelle est la meilleure façon de commencer à refléter ?",
      options: [
        "Tout copier",
        "S'aligner sur un petit signal",
        "Changer tout ton style",
        "Parler davantage",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Pourquoi le miroir doit-il rester subtil ?",
      options: [
        "Pour semer la confusion",
        "Parce que trop de copie paraît faux",
        "Pour éviter le lien",
        "Pour rester silencieux",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question:
        "Qu'est-ce qui vient en premier dans « rejoindre, puis guider » ?",
      options: ["Guider", "S'aligner", "La pause", "Expliquer"],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Que devrais-tu faire si tu ne te sens plus toi-même ?",
      options: [
        "Refléter davantage",
        "Revenir plus près de ta base",
        "Parler plus vite",
        "Changer de sujet",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Le miroir naturel aide les gens à se sentir :",
      options: ["Sous pression", "Confus", "Plus à l'aise", "Jugés"],
      correctAnswer: 2,
    },
  ],
  24: [
    {
      id: 1,
      question: "Où les émotions apparaissent-elles souvent en premier ?",
      options: [
        "Seulement dans les pensées",
        "Dans le corps",
        "Seulement dans ta voix",
        "Chez les autres",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce qui peut aider à réduire un pic émotionnel ?",
      options: [
        "Une histoire plus dramatique",
        "Une explication plus calme",
        "Parler plus vite",
        "Ignorer le ressenti",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi prendre du recul par rapport à l'émotion ?",
      options: [
        "Pour se déconnecter",
        "Pour créer de l'espace",
        "Pour éviter les gens",
        "Pour supprimer le ressenti",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Que devrais-tu faire avant de supposer un sens ?",
      options: [
        "Réagir vite",
        "Le vérifier",
        "Rester silencieux pour toujours",
        "Changer de sujet",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Une bonne maîtrise émotionnelle signifie :",
      options: [
        "Supprimer l'émotion",
        "Ignorer l'émotion",
        "Remarquer et répondre avec choix",
        "Éviter le stress",
      ],
      correctAnswer: 2,
    },
  ],
  25: [
    {
      id: 1,
      question:
        "Que devrais-tu faire avant de dire quelque chose d'important ?",
      options: [
        "Parler plus vite",
        "Prendre une respiration lente",
        "Ajouter plus de détails",
        "Élever la voix",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce qu'une formulation sincère ?",
      options: [
        "Utiliser de grands mots",
        "Parler pour tout le monde",
        "Partir de ton vrai point de vue",
        "Tout expliquer",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Qu'est-ce qui vaut mieux que dire « nous pensons tous » ?",
      options: [
        "« Les gens disent »",
        "« Je pense »",
        "« Tout le monde sait »",
        "« C'est évident »",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Qu'est-ce qui rend un message plus fort ?",
      options: [
        "Ajouter plus de points",
        "Parler plus longtemps",
        "Garder une idée claire",
        "Utiliser des mots complexes",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Parler avec une conviction calme signifie :",
      options: [
        "Essayer de paraître impressionnant",
        "Parler avec honnêteté, clarté et stabilité",
        "Contrôler toute la conversation",
        "Parler sans pauses",
      ],
      correctAnswer: 1,
    },
  ],
  26: [
    {
      id: 1,
      question: "Que se passe-t-il si tu n'es que chaleureux mais pas clair ?",
      options: [
        "Les gens peuvent t'apprécier mais rester incertains",
        "Les gens font toujours confiance à ta direction",
        "Tu parais plus autoritaire",
        "La situation devient plus claire",
      ],
      correctAnswer: 0,
    },
    {
      id: 2,
      question: "Quel est le meilleur ordre dans un moment difficile ?",
      options: [
        "Corriger d'abord, écouter ensuite",
        "Reconnaître d'abord, puis guider",
        "Parler plus fort, puis expliquer",
        "Poser une limite, puis sourire",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Qu'est-ce qui fait une bonne formulation de limite ?",
      options: [
        "Elle est longue et détaillée",
        "Elle est émotive et ferme",
        "Elle est calme et directe",
        "Elle est vague et polie",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Lequel est un signal de clarté ?",
      options: [
        "Petit sourire",
        "Regard doux",
        "Rythme plus lent",
        "Mouvement nerveux",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Pourquoi utiliser un ancrage visuel ?",
      options: [
        "Pour paraître plus grand que les autres",
        "Pour aider la pièce à se concentrer",
        "Pour éviter de parler",
        "Pour impressionner les gens",
      ],
      correctAnswer: 1,
    },
  ],
  27: [
    {
      id: 1,
      question: "Que devrais-tu faire d'abord quand quelqu'un t'interrompt ?",
      options: [
        "Parler plus fort tout de suite",
        "Arrêter complètement de parler",
        "Utiliser une phrase de maintien calme",
        "L'ignorer et continuer plus vite",
      ],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Quel est le but du maintien non verbal ?",
      options: [
        "Paraître dominant",
        "Soutenir ta limite calmement",
        "Gêner l'autre personne",
        "Éviter de parler",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi dire quand tu reviendras vers la personne ?",
      options: [
        "Pour terminer la conversation",
        "Pour lui donner l'impression d'être ignorée",
        "Pour réduire la mise sur la défensive",
        "Pour changer de sujet",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Qu'est-ce qu'une bonne règle de groupe dans une discussion ?",
      options: [
        "Seule la personne la plus forte parle",
        "Chacun peut finir avant que les autres répondent",
        "Les interruptions sont normales",
        "Parler le plus vite possible",
      ],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "Bien gérer les interruptions signifie :",
      options: [
        "Dominer l'autre personne",
        "Devenir sec rapidement",
        "Rester calme, clair et respectueux",
        "Éviter les conversations difficiles",
      ],
      correctAnswer: 2,
    },
  ],
  28: [
    {
      id: 1,
      question: "Que devrais-tu faire avant d'exprimer ton désaccord ?",
      options: [
        "Les corriger immédiatement",
        "Nommer d'abord ce qui est valable",
        "Parler plus vite",
        "Changer de sujet",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "Qu'est-ce que la méthode de l'homme d'acier t'aide à faire ?",
      options: [
        "Attaquer les idées faibles plus vite",
        "Reformuler leur point de vue avec justesse",
        "Éviter complètement le désaccord",
        "Terminer la conversation",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Pourquoi proposer un petit test ?",
      options: [
        "Pour retarder le problème",
        "Pour prouver rapidement qu'ils ont tort",
        "Pour passer de l'opinion à la preuve",
        "Pour éviter de prendre une décision",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Qu'est-ce que le fait d'inviter leur réponse produit ?",
      options: [
        "Ça crée une responsabilité partagée",
        "Ça te fait paraître plus faible",
        "Ça met fin à la discussion",
        "Ça évite le désaccord",
      ],
      correctAnswer: 0,
    },
    {
      id: 5,
      question: "Un désaccord respectueux signifie :",
      options: [
        "Gagner par la force",
        "Rester juste et clair",
        "Ne jamais remettre en question les idées",
        "Être d'accord avec tout",
      ],
      correctAnswer: 1,
    },
  ],
  29: [
    {
      id: 1,
      question: "Qu'est-ce qui crée généralement plus de résistance ?",
      options: ["La curiosité", "Le respect", "La pression", "Les questions"],
      correctAnswer: 2,
    },
    {
      id: 2,
      question: "Quel est le but d'une bonne question qui guide ?",
      options: [
        "Faire sentir à l'autre personne qu'elle a tort",
        "Aider l'autre personne à penser clairement",
        "Terminer la conversation rapidement",
        "Prouver que ton idée est meilleure",
      ],
      correctAnswer: 1,
    },
    {
      id: 3,
      question: "Comment devrais-tu présenter une suggestion ?",
      options: [
        "Comme un ordre",
        "Comme la seule réponse",
        "Comme une option",
        "Comme une critique",
      ],
      correctAnswer: 2,
    },
    {
      id: 4,
      question: "Quelle est la première partie du retour SBI ?",
      options: ["L'impact", "La situation", "L'intention", "La solution"],
      correctAnswer: 1,
    },
    {
      id: 5,
      question: "L'influence respectueuse signifie :",
      options: [
        "Guider sans force",
        "Éviter le retour",
        "Parler le plus",
        "Contrôler les gens",
      ],
      correctAnswer: 0,
    },
  ],
  30: [
    {
      id: 1,
      question: "Qu'est-ce qui t'aide à voir clairement ta progression ?",
      options: [
        "Ignorer le passé",
        "Faire le point sur tes progrès",
        "Changer tous tes objectifs",
        "Recommencer à zéro",
      ],
      correctAnswer: 1,
    },
    {
      id: 2,
      question: "À quoi tes mots de style devraient-ils ressembler ?",
      options: [
        "Impressionnants",
        "Complexes",
        "Vrais et naturels",
        "Différents de qui tu es",
      ],
      correctAnswer: 2,
    },
    {
      id: 3,
      question: "Que fait l'exercice d'intégration de la présence ?",
      options: [
        "Il te fait parler plus vite",
        "Il aide ton corps à s'accorder avec ton style",
        "Il remplace la pratique",
        "Il évite la réflexion",
      ],
      correctAnswer: 1,
    },
    {
      id: 4,
      question: "Quelle est la meilleure façon de continuer après le jour 30 ?",
      options: [
        "Travailler sur tout à la fois",
        "Arrêter de pratiquer",
        "Choisir une compétence et un déclencheur",
        "Attendre de te sentir motivé",
      ],
      correctAnswer: 2,
    },
    {
      id: 5,
      question: "Cette dernière leçon parle surtout de :",
      options: [
        "Apprendre une compétence entièrement nouvelle",
        "Transformer le parcours en comportement quotidien",
        "Recommencer le parcours",
        "Te comparer aux autres",
      ],
      correctAnswer: 1,
    },
  ],
};
