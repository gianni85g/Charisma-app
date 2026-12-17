import { Lesson } from "../types";

/*
  French translation of day27. Faithful 1:1 of the English source (same
  structure, 4 steps; steps 3 and 4 share the same per-step video, matching EN).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day27: Lesson = {
  id: 27,
  day: 27,
  title: "Gère les interruptions calmement",
  description: "Garde ton espace de parole sans devenir tendu ou sec.",
  estimatedDurationMinutes: 15,

  skillName: "Limites calmes",
  identityFrame:
    "Une personne qui reste calme, claire et respectueuse quand on l'interrompt.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui protège sa voix avec un contrôle calme.\nTu n'essaies pas de dominer les gens.\nTu gardes la parole calmement.\nTu poses des limites sans tension.\nTu rends la parole avec respect.\nC'est la force des limites calmes.",

  reflectionPrompts: [
    "Comment ai-je réagi quand quelqu'un m'a interrompu aujourd'hui ?",
    "Mon ton est-il resté calme et posé ?",
    "Ai-je terminé mon point avant de rendre la parole ?",
    "Demain je me concentrerai sur : le maintien verbal, le maintien non verbal ou rendre la parole clairement.",
  ],

  videos: [
    {
      label: "How to Stop People from Interrupting You: Verbal Tips",
      url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
    },
    {
      label: "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
      url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
    },
    {
      label: "How to Deal with People Who Interrupted You",
      url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Les bons communicateurs ne se battent pas pour l'espace. Ils le gardent calmement.\nLe jour 26 tu t'es entraîné à être chaleureux et clair. Aujourd'hui tu utilises cet équilibre quand quelqu'un t'interrompt.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Quand on les interrompt, beaucoup de gens soit arrêtent de parler, soit se mettent sur la défensive.\nSi tu t'arrêtes trop vite, ton message disparaît. Si tu réagis sèchement, la conversation devient tendue.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une limite respectueuse protège la clarté.\nFais une pause, garde ta place calmement, termine ton point, puis rends la parole.\nCela garde à la fois ton message et la relation intacts.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Utilise un maintien verbal",
      description: "Mets l'interruption en pause avec une phrase calme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais une brève pause.",
            "Utilise une courte phrase de maintien, comme : Un instant. Laisse-moi finir.",
            "Garde un ton calme.",
            "Termine ton point.",
            "N'accélère pas et ne parais pas sec.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une courte phrase calme protège ton espace de parole.\nTu ne fais pas taire la personne. Tu montres que ton point n'est pas encore terminé.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu expliques ton idée.\n\nQuelqu'un t'interrompt.\n\nTu dis :\n« Un instant. Laisse-moi finir. »\n\nPuis tu continues sans te précipiter.\nTon point reste clair.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu mis l'interruption en pause avec une phrase calme au lieu de réagir vite ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as protégé ton point sans créer de conflit.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Stop People from Interrupting You: Verbal Tips",
          url: "https://www.youtube.com/watch?v=IcC1aNtPEVw",
        },
      ],
    },
    {
      id: 2,
      title: "Utilise un maintien non verbal",
      description: "Utilise un signal corporel simple pour soutenir ta limite.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Lève une paume ouverte et détendue.",
            "Garde ton visage calme.",
            "Garde tes épaules détendues.",
            "Termine ta phrase lentement.",
            "Baisse ta main quand tu as fini.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ton corps peut garder la parole avant même que tu dises grand-chose.\nUne paume ouverte détendue et une posture stable signalent que tu n'as pas fini. La clé est un contrôle calme, pas la force.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu parles et quelqu'un commence à te couper la parole.\n\nTu lèves une paume ouverte et détendue, tu gardes ta voix posée et tu dis :\n« Juste une seconde. »\n\nTu termines ta phrase.\nPuis tu baisses ta main.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton corps t'a-t-il aidé à garder la parole sans paraître agressif ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as utilisé un langage corporel calme pour soutenir tes mots.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Get Somebody to Stop Interrupting You with 4 Simple Tips",
          url: "https://www.youtube.com/watch?v=HuAGd_e-Dso",
        },
      ],
    },
    {
      id: 3,
      title: "Promets le retour",
      description: "Montre clairement que l'autre personne sera entendue.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Dis quand tu reviendras vers elle.",
            "Termine ton point.",
            "Utilise son prénom si c'est utile.",
            "Fais une pause quand ton point est complet.",
            "Réinvite-la clairement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens interrompent moins quand ils sont sûrs d'avoir leur tour.\nUne promesse claire de revenir rend la limite respectueuse.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un camarade intervient avant que tu aies fini.\n\nTu dis :\n« Laisse-moi finir cette partie, puis Maya, je veux ton avis. »\n\nTu termines ta pensée.\nPuis tu te tournes vers Maya et tu dis :\n« Vas-y. »\n\nElle se sent incluse, et tu finis quand même ton point.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu clairement montré qu'elle serait entendue ensuite ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as gardé ta place tout en gardant l'échange respectueux.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
    {
      id: 4,
      title: "Pose une règle de groupe",
      description: "Protège l'espace de parole de tous, pas seulement le tien.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Attends une pause naturelle.",
            "Énonce la règle simplement.",
            "Garde un ton neutre.",
            "Applique la règle de la même façon à tout le monde.",
            "Reviens à la discussion.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Parfois la meilleure limite concerne tout le groupe.\nUne simple règle commune améliore la pièce sans accuser une seule personne.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Les gens continuent de se couper la parole pendant la discussion.\n\nTu dis :\n« Assurons-nous que chacun puisse finir, puis on répond. »\n\nLa pièce se calme.\nLes gens commencent à attendre davantage avant d'intervenir.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Énoncer une règle simple a-t-il amélioré la dynamique de la pièce ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as amélioré la conversation au lieu de seulement y réagir.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Deal with People Who Interrupted You",
          url: "https://www.youtube.com/watch?v=_nZUL4bzlZE",
        },
      ],
    },
  ],
};
