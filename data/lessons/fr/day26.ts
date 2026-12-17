import { Lesson } from "../types";

/*
  French translation of day26. Faithful 1:1 of the English source (same
  structure, 4 steps; step 1 uses two bullets blocks for warmth/clarity cues).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day26: Lesson = {
  id: 26,
  day: 26,
  title: "Sois chaleureux et clair",
  description: "Sois bienveillant tout en guidant clairement.",
  estimatedDurationMinutes: 15,

  skillName: "Communication chaleureuse et claire",
  identityFrame: "Une personne chaleureuse, calme et claire.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un avec qui les gens se sentent bien et qu'ils ont envie de suivre.\nTu n'essaies pas de contrôler les gens.\nTu ouvres avec chaleur.\nTu parles avec une clarté calme.\nTu donnes une direction sans dureté.\nC'est une communication chaleureuse et claire.",

  reflectionPrompts: [
    "Quand ai-je bien équilibré chaleur et clarté aujourd'hui ?",
    "Ai-je penché trop vers la douceur ou trop vers la dureté ?",
    "Ai-je reconnu avant de guider ?",
    "Demain je me concentrerai sur : ouvrir avec chaleur, guider clairement ou poser une limite calme.",
  ],

  videos: [
    {
      label: "The Magic Combination of Warmth and Competence",
      url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
    },
    {
      label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
      url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
    },
    {
      label: "What It Really Means to Set Boundaries | Simon Sinek",
      url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
    },
    {
      label: "How to Command the Room with Presence",
      url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "La chaleur aide les gens à se détendre.\nLe jour 25 tu as parlé avec une conviction calme. Aujourd'hui tu réunis la chaleur et la direction.\nLes gens doivent se sentir respectés et savoir ce qui vient ensuite.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Si tu n'es que chaleureux, les gens peuvent t'apprécier mais rester incertains.\nSi tu n'es que ferme, les gens peuvent écouter mais se sentir tendus. Tu as besoin des deux.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La chaleur ouvre le moment. La clarté lui donne une direction.\nReconnais d'abord, puis guide clairement. Ça paraît calme, bienveillant et fort.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Équilibre chaleur et clarté",
      description:
        "Utilise des signaux de chaleur et des signaux de clarté dans le même moment.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Fais ceci maintenant : signaux de chaleur",
          items: [
            "Regard doux",
            "Petit sourire",
            "Posture ouverte",
            "Écoute calme",
          ],
        },
        {
          type: "bullets",
          title: "Puis ajoute : signaux de clarté",
          items: [
            "Corps immobile",
            "Rythme plus lent",
            "Voix calme",
            "Étape suivante claire",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens sentent vite deux choses : s'ils se sentent en sécurité avec toi et s'ils peuvent faire confiance à ta direction.\nLa chaleur d'abord. La clarté ensuite. Utilise les deux dans le même moment.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu rencontres un nouveau collègue.\n\nTu le regardes, tu fais un petit sourire et tu dis :\n« Salut, content de te rencontrer. »\n\nPuis, quand tu expliques le plan, tu ralentis et tu dis :\n« Commençons par cette partie d'abord. »\n\nIl se sent à l'aise avec toi et au clair sur ce qu'il faut faire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Quel côté te paraît plus naturel en ce moment : la chaleur ou la clarté ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Chaleureux et clair peuvent coexister.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Magic Combination of Warmth and Competence",
          url: "https://www.youtube.com/watch?v=doEi4hnO1S8",
        },
      ],
    },
    {
      id: 2,
      title: "Commence avec chaleur, termine avec clarté",
      description:
        "Ouvre avec de la connexion, puis rends la direction claire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Reconnais d'abord la personne ou sa préoccupation.",
            "Écoute sans interrompre.",
            "Énonce ton point clairement.",
            "Donne une étape suivante.",
            "Termine par une dernière phrase plus lente.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens réagissent mieux quand ils se sentent d'abord vus.\nUne fois qu'ils se sentent entendus, une direction claire passe plus facilement.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un collègue s'inquiète de l'échéance.\n\nTu dis :\n« Je comprends pourquoi c'est stressant. »\n\nPuis tu ajoutes :\n« Gardons le plan simple et finissons la première partie aujourd'hui. »\n\nLa personne se sent entendue, et l'étape suivante est claire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu reconnu d'abord avant de donner une direction ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu le moment sûr et clair.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Why Good Leaders Make You Feel Safe | Simon Sinek",
          url: "https://www.youtube.com/watch?v=lmyZMtPVodo",
        },
      ],
    },
    {
      id: 3,
      title: "Pose une limite calme",
      description: "Pose une limite sans paraître dur.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Reconnais le point brièvement.",
            "Dis ce qui doit se passer ensuite.",
            "Garde un ton posé.",
            "Utilise des mots simples.",
            "Évite de trop te défendre.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une limite n'a pas besoin de paraître froide.\nCalme, respectueux et direct protège la conversation sans créer de tension.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "La discussion continue de s'éloigner du sujet.\n\nTu dis :\n« J'entends ton point. Finissons d'abord cette décision. »\n\nTu restes calme.\nLe groupe revient au sujet principal.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu posé la limite clairement sans paraître sec ou sur la défensive ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as guidé le moment sans devenir dur.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "What It Really Means to Set Boundaries | Simon Sinek",
          url: "https://www.youtube.com/watch?v=6qd8GV8e59E",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise un ancrage visuel",
      description: "Utilise ta position pour aider les gens à se concentrer.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque quand la pièce a besoin de plus de concentration.",
            "Déplace-toi à un endroit dégagé si besoin.",
            "Ancre tes pieds.",
            "Immobilise ton corps.",
            "Livre un point clair.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ton corps peut signaler qu'il est temps de se concentrer.\nTu n'as pas besoin de dominer la pièce. Tu as seulement besoin de devenir immobile et clair.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Les gens commencent à se couper la parole.\n\nTu avances légèrement, tu arrêtes de bouger et tu dis :\n« Concentrons-nous sur l'étape suivante. »\n\nLes gens te regardent, et la pièce devient plus calme.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta position physique a-t-elle aidé les gens à se concentrer plus vite ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as utilisé ton corps pour soutenir une direction calme.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Command the Room with Presence",
          url: "https://www.youtube.com/shorts/F-W-95r2Rvs",
        },
      ],
    },
  ],
};
