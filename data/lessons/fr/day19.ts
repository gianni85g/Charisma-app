import { Lesson } from "../types";

/*
  French translation of day19. Faithful 1:1 of the English source (same
  structure, same block/step counts; step 3 keeps its "Useful Lines" bullets
  block). Flashcards, quiz, and habits live in data/flashcards/fr,
  data/quizzes/fr, data/habits/fr. Video labels stay in English (real YouTube
  titles).
*/
export const day19: Lesson = {
  id: 19,
  day: 19,
  title: "Guide un groupe clairement",
  description:
    "Aide un groupe à se concentrer, à suivre et à conclure clairement.",
  estimatedDurationMinutes: 15,

  skillName: "Clarté de groupe",
  identityFrame:
    "Une personne qui apporte une structure calme aux conversations de groupe.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui aide les groupes à se concentrer.\nTu n'essaies pas de dominer la pièce.\nTu donnes une direction tôt.\nTu gardes l'attention sur ce qui compte.\nTu fais avancer le groupe calmement.\nC'est un leadership de groupe calme.",

  reflectionPrompts: [
    "À quel moment ai-je aidé un groupe à se concentrer aujourd'hui ?",
    "À quel moment une conversation a-t-elle commencé à s'égarer ?",
    "Ai-je terminé par un résultat clair ?",
    "Demain je me concentrerai sur : l'objectif, le chemin ou le résultat.",
  ],

  videos: [
    {
      label: "How to Lead a Meeting Effectively",
      url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
    },
    {
      label: "How and Why to Write Meeting Agendas like a Pro",
      url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
    },
    {
      label: "How to Run an Effective Meeting 5 Tips",
      url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
    },
    {
      label: "How to Speak Clearly and Confidently by Backing Up What You Say",
      url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Les groupes ont besoin d'une direction.\nLe jour 18 tu as entraîné un langage clair et crédible. Aujourd'hui tu utilises la clarté pour guider un groupe.\nTu n'as pas besoin de dominer la pièce. Tu as besoin d'aider les gens à se concentrer, à suivre et à conclure.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Beaucoup de conversations de groupe s'égarent.\nLes gens parlent, mais la pièce n'avance pas. Pas de focus clair, pas de chemin clair, pas de fin claire.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une forte présence de groupe commence par une direction.\nQuand les gens connaissent l'objectif, le chemin et le résultat, ils se détendent et avancent calmement.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Nomme l'objectif tôt",
      description: "Dis au groupe pourquoi cette conversation compte.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Énonce l'objectif en une phrase.",
            "Utilise des mots simples.",
            "Dis-le vers le début.",
            "Vérifie que les gens comprennent le focus.",
            "Reviens à l'objectif si la conversation s'égare.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un groupe se concentre plus vite quand les gens savent pourquoi ils parlent.\nUn objectif simple donne à la pièce un centre clair.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Flou :\n« Parlons du calendrier. »\n\nClair :\n« L'objectif aujourd'hui est de décider du calendrier final. »\n\nUn objectif clair donne au groupe un centre clair.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La pièce a-t-elle paru plus concentrée une fois l'objectif clair ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as donné au groupe un centre clair.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Lead a Meeting Effectively",
          url: "https://www.youtube.com/watch?v=8hY-90MZolQ",
        },
      ],
    },
    {
      id: 2,
      title: "Montre le chemin",
      description: "Dis aux gens comment tu vas avancer dans la conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Nomme les 2 ou 3 parties de la conversation.",
            "Garde l'ordre simple.",
            "Avance une partie à la fois.",
            "Signale quand tu passes à la partie suivante.",
            "Évite de sauter d'un sujet à l'autre.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens suivent mieux quand ils connaissent l'ordre.\nUn chemin simple réduit la confusion et rend le groupe plus calme.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Au lieu de sauter partout, dis :\n« D'abord, on passe en revue l'état actuel.\nEnsuite, on regarde les problèmes.\nEnfin, on décide des prochaines étapes. »\n\nUn chemin clair rend la conversation plus facile à suivre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le groupe a-t-il suivi la conversation plus facilement ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu la conversation plus facile à suivre.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How and Why to Write Meeting Agendas like a Pro",
          url: "https://www.youtube.com/watch?v=twvM7IJQ5PQ",
        },
      ],
    },
    {
      id: 3,
      title: "Ramène l'attention",
      description: "Redirige en douceur quand le groupe perd le focus.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque quand la conversation s'égare.",
            "Reconnais le point brièvement.",
            "Relie-le à l'objectif.",
            "Utilise une voix calme.",
            "Continue avec la décision principale ou l'étape suivante.",
          ],
        },
        {
          type: "bullets",
          title: "Phrases utiles",
          items: [
            "« C'est important. Revenons d'abord à la décision principale. »",
            "« Bon point. Finissons cette partie, puis on y revient. »",
            "« Concentrons-nous un instant sur la décision clé. »",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les conversations de groupe s'égarent naturellement.\nUne redirection calme protège l'attention du groupe sans créer de tension.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Le groupe commence à parler de sujets secondaires.\nTu dis :\n« C'est important. Revenons d'abord à la décision principale. »\n\nTu reconnais le point, puis tu ramènes la pièce.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu pu rediriger sans créer de tension ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as protégé l'attention du groupe.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Run an Effective Meeting 5 Tips",
          url: "https://www.youtube.com/watch?v=iQsw3cdJbbM",
        },
      ],
    },
    {
      id: 4,
      title: "Termine par le résultat",
      description:
        "Conclus avec ce qui a été décidé ou ce qui se passe ensuite.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Résume le résultat.",
            "Dis la prochaine action.",
            "Nomme le responsable si nécessaire.",
            "Dis quand ça aura lieu si nécessaire.",
            "Termine clairement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une conversation de groupe n'est pas terminée tant que les gens ne savent pas ce qui a changé.\nUne conclusion claire fait que chacun repart avec la même décision et la même prochaine action.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Fin floue :\n« Ok, je crois que c'est tout pour l'instant. »\n\nFin claire :\n« Donc on s'est mis d'accord sur le calendrier, et j'envoie la version finale d'ici demain. »\n\nLe groupe repart en sachant ce qui a été décidé et ce qui se passe ensuite.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Les gens sont-ils repartis avec une compréhension claire du résultat ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as aidé le groupe à conclure avec une direction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently by Backing Up What You Say",
          url: "https://www.youtube.com/watch?v=Q88-FUNQWi0",
        },
      ],
    },
  ],
};
