import { Lesson } from "../types";

/*
  French translation of day12. Faithful 1:1 of the English source (same
  structure, 5 steps; steps 2 and 5 have no per-step video, matching EN).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day12: Lesson = {
  id: 12,
  day: 12,
  title: "Fais des pauses et parle clairement",
  description:
    "Utilise de courtes pauses pour sonner calme, clair et maître de toi.",
  estimatedDurationMinutes: 15,

  skillName: "Parole claire",
  identityFrame:
    "Une personne qui parle clairement, fait des pauses avec calme et ne se précipite pas.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui parle sans encombrement.\nTu n'essaies pas de paraître parfait.\nTu fais des pauses à dessein.\nTu remplaces les mots de remplissage par le souffle.\nTu termines tes pensées clairement.",

  reflectionPrompts: [
    "À quel moment ai-je fait une pause au lieu de me précipiter ?",
    "Quel mot de remplissage est apparu le plus aujourd'hui ?",
    "Quelle pause a paru la plus naturelle ?",
    "Demain je me concentrerai sur : la micro-pause, la pause d'impact ou les phrases courtes.",
  ],

  videos: [
    {
      label: "How to Group Words & Pause for Natural-Sounding English",
      url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
    },
    {
      label: "How to Instantly Stop Saying Um",
      url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
    },
    {
      label: "How to Avoid Filler Words",
      url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Le silence fait partie d'une parole forte.\nLe jour 11 tu as entraîné la variété vocale. Aujourd'hui tu entraînes la maîtrise.\nUne courte pause peut rendre tes mots plus forts.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Se précipiter affaiblit ton message.\nCombler chaque silence par « euh » ou « genre » rend la parole moins claire, et un débit rapide peut paraître nerveux même quand tes idées sont bonnes.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Les pauses créent l'assurance.\nUne petite pause donne du temps à ton cerveau et aussi à ton auditeur.\nLes bons orateurs ne craignent pas le silence. Ils l'utilisent.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Utilise la micro-pause",
      description: "Ajoute de petites pauses entre les idées.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Dis une phrase.",
            "Fais une brève pause là où l'idée change.",
            "Garde ton corps détendu.",
            "Continue calmement.",
            "Répète avec 2 nouvelles phrases.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une micro-pause est une très courte pause à l'intérieur d'une phrase.\nElle sépare une idée de la suivante, ce qui rend ta parole plus facile à suivre.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Fais une pause là où l'idée change :\n« J'ai terminé le travail, ... et je l'ai envoyé ce matin. »\nLa pause aide l'auditeur à suivre ton sens.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton débit a-t-il paru plus lent et plus clair ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "De petites pauses, une parole plus claire.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Group Words & Pause for Natural-Sounding English",
          url: "https://www.youtube.com/watch?v=cjcYjsvU1e0",
        },
      ],
    },
    {
      id: 2,
      title: "Utilise la pause d'impact",
      description: "Fais une pause avant la phrase la plus importante.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une idée clé.",
            "Fais une pause un instant avant de la dire.",
            "Reste détendu.",
            "Dis la phrase clé clairement.",
            "Fais une nouvelle pause avant de poursuivre.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une pause d'impact arrive juste avant quelque chose d'important.\nElle crée de l'attention. Les gens se concentrent naturellement sur ce qui suit.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Fais une pause avant le message clé :\n« Il y a une chose que nous devons régler ... le délai. »\nLa pause fait ressortir les derniers mots.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La pause a-t-elle rendu le message plus fort ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "La pause a fait ressortir les mots clés.",
          variant: "win",
        },
      ],
    },
    {
      id: 3,
      title: "Remplace les mots de remplissage par le souffle",
      description: "Utilise le silence à la place des mots de remplissage.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque quand un mot de remplissage va sortir.",
            "Ferme la bouche.",
            "Prends une respiration silencieuse.",
            "Laisse la pause se faire.",
            "Puis continue à parler.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un mot de remplissage apparaît quand ton cerveau a besoin d'un instant.\nUne respiration silencieuse dans cet espace sonne plus calme et plus maîtrisée qu'un son.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Au lieu de :\n« Alors, euh, je pense qu'on devrait commencer maintenant. »\nEssaie :\n« Alors ... je pense qu'on devrait commencer maintenant. »\nLa pause paraît plus calme et plus maîtrisée.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La pause a-t-elle été plus forte que le mot de remplissage ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une respiration à la place d'un mot de remplissage sonne plus calme.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Instantly Stop Saying Um",
          url: "https://www.youtube.com/watch?v=k_ruPBuSSL0",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise des phrases courtes",
      description: "Garde tes idées nettes et faciles à dire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Dis une pensée.",
            "Arrête-toi.",
            "Fais une petite pause.",
            "Commence la pensée suivante à neuf.",
            "Évite de tout relier par « et... »",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les phrases longues sont plus difficiles à maîtriser.\nLes phrases courtes sont plus faciles à dire clairement, et chaque idée a une fin nette, alors les mots de remplissage disparaissent.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Version longue :\n« J'ai appelé le client et ensuite j'ai vérifié le fichier et ensuite j'ai envoyé la mise à jour. »\nVersion courte :\n« J'ai appelé le client. Puis j'ai vérifié le fichier. Puis j'ai envoyé la mise à jour. »\nLes phrases courtes sonnent plus claires et plus maîtrisées.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Des phrases plus courtes ont-elles réduit les mots de remplissage ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Des phrases courtes, une parole claire.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Avoid Filler Words",
          url: "https://www.youtube.com/watch?v=hUY8DiQgUUg",
        },
      ],
    },
    {
      id: 5,
      title: "Utilise tes pauses aujourd'hui",
      description: "Utilise des pauses calmes dans de vraies conversations.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Dans 3 conversations aujourd'hui, choisis-en un",
          items: [
            "Utilise une micro-pause entre les idées.",
            "Utilise une pause d'impact avant une phrase importante.",
            "Remplace un mot de remplissage par le silence.",
            "Utilise des phrases courtes pour une explication.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Fais court. Reste naturel.\nDe petites répétitions réelles installent l'habitude plus vite qu'une longue pratique.",
        },
        {
          type: "callout",
          title: "Si ça paraît bizarre",
          text: "Fais la pause plus petite.\nTu n'as pas besoin de forcer le silence.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Quelle pause a paru la plus naturelle aujourd'hui ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Des pauses calmes ont marché dans une vraie conversation.",
          variant: "win",
        },
      ],
    },
  ],
};
