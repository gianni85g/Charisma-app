import { Lesson } from "../types";

/*
  French translation of day29. Faithful 1:1 of the English source (same
  structure, 4 steps; step 3 uses a bullets block for the option lines).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day29: Lesson = {
  id: 29,
  day: 29,
  title: "Guide sans forcer",
  description:
    "Aide les gens à avancer par le respect, les questions et un retour clair.",
  estimatedDurationMinutes: 15,

  skillName: "Influence respectueuse",
  identityFrame:
    "Une personne qui guide clairement, pose de bonnes questions et donne un retour juste.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui guide sans force.\nTu n'essaies pas de contrôler les gens.\nTu guides avec des questions.\nTu proposes des idées avec légèreté.\nTu donnes un retour clairement et avec justesse.\nC'est l'influence respectueuse.",

  reflectionPrompts: [
    "Quelle question a le mieux guidé quelqu'un aujourd'hui ?",
    "Ma suggestion a-t-elle paru légère ou insistante ?",
    "Ai-je donné un retour avec des faits au lieu de jugements ?",
    "Demain je me concentrerai sur : les questions, les options ou un retour clair.",
  ],

  videos: [
    {
      label: "How to Develop Influence as a Leader",
      url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
    },
    {
      label: "Unlocking the Power of Great Questions",
      url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
    },
    {
      label: "How to Influence People as a Leader",
      url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
    },
    {
      label: "Give Feedback with Situation-Behavior-Impact (SBI)",
      url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "La pression crée de la résistance.\nLe jour 28 tu t'es entraîné au désaccord respectueux. Aujourd'hui tu t'entraînes à l'influence respectueuse.\nGuide les gens avec des questions, des options et un retour juste plutôt qu'avec la force.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Quand les gens se sentent poussés, ils se défendent.\nQuand ils se sentent respectés, ils restent plus ouverts. Guider fonctionne mieux quand les gens gardent le sentiment d'avoir le choix.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "L'influence respectueuse commence par la curiosité.\nPose plus de questions. Pousse moins. Propose les idées comme des options. Utilise des faits quand tu donnes un retour.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Adopte l'état d'esprit du pouvoir doux",
      description: "Guide par le respect et la curiosité.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Garde une voix calme.",
            "Écoute avant de donner ton avis.",
            "Demande leur point de vue tôt.",
            "Reformule une partie de ce qu'ils ont dit.",
            "Garde ton point court.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens résistent à la pression, même quand le conseil est utile.\nIls réagissent mieux quand ils se sentent d'abord respectés et entendus.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un collègue t'apporte une idée dont tu n'es pas sûr.\n\nAu lieu de le corriger tout de suite, tu dis :\n« Explique-moi d'abord comment tu le vois. »\n\nIl en dit plus.\nMaintenant il se sent entendu, et tu as plus d'espace pour bien guider la conversation.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Es-tu resté curieux avant d'essayer de diriger la conversation ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as réduit la résistance avant de donner ton avis.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Develop Influence as a Leader",
          url: "https://www.youtube.com/watch?v=Jvu8-7pm9wc",
        },
      ],
    },
    {
      id: 2,
      title: "Guide par les questions",
      description: "Utilise des questions ouvertes pour guider la réflexion.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Demande quel résultat ils veulent.",
            "Demande ce qui n'est pas clair.",
            "Demande quelle est l'étape suivante la plus simple.",
            "Laisse-leur le temps de réfléchir.",
            "Évite de répondre trop vite à leur place.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens font plus confiance à leurs propres conclusions qu'aux instructions.\nUne bonne question les aide à penser clairement sans se sentir poussés.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un ami se sent bloqué sur la manière de commencer un projet.\n\nAu lieu de dire :\n« Fais juste ça d'abord. »\n\nTu demandes :\n« Quelle est la première étape la plus simple qui rendrait ça plus facile ? »\n\nIl fait une pause et trouve lui-même une action claire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta question a-t-elle aidé l'autre personne à penser par elle-même ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as guidé la réflexion sans prendre le contrôle.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Unlocking the Power of Great Questions",
          url: "https://www.youtube.com/watch?v=2K-Ue5yFynE",
        },
      ],
    },
    {
      id: 3,
      title: "Propose les idées comme des options",
      description: "Présente les suggestions sans pression.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Fais ceci maintenant : utilise une de ces phrases",
          items: [
            "« Une option pourrait être… »",
            "« Une autre possibilité, c'est… »",
            "« On pourrait essayer… »",
            "« Qu'en penses-tu ? »",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une idée est plus facile à entendre quand elle ressemble à une option.\nLes ordres créent de la résistance. Les options invitent à la collaboration.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ton groupe ne sait pas trop comment tester une nouvelle idée.\n\nTu dis :\n« Une option pourrait être de l'essayer d'abord avec un petit groupe. Qu'en penses-tu ? »\n\nL'idée passe plus facilement parce qu'elle ne paraît pas forcée.\nMaintenant le groupe commence à en discuter ensemble.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta suggestion a-t-elle ressemblé à une option plutôt qu'à un ordre ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu la collaboration plus facile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Influence People as a Leader",
          url: "https://www.youtube.com/watch?v=4p_GIBJO22E",
        },
      ],
    },
    {
      id: 4,
      title: "Donne un retour juste",
      description: "Utilise la situation, le comportement et l'impact.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Nomme la situation.",
            "Décris le comportement que tu as remarqué.",
            "Explique l'impact.",
            "Garde un ton calme.",
            "Demande leur point de vue.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un retour précis paraît plus juste qu'une critique vague.\nLes faits rendent le retour plus facile à discuter sans se sentir attaqué.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu dois donner un retour après une discussion de groupe.\n\nTu dis :\n« Dans la réunion d'hier, tu as coupé la parole plusieurs fois, et ça a rendu plus difficile pour les autres de finir leurs points. Comment l'as-tu vécu ? »\n\nLe retour reste précis.\nLa conversation devient plus facile à aborder sans reproche.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu décrit la situation clairement au lieu de juger la personne ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as donné un retour sans reproche.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Give Feedback with Situation-Behavior-Impact (SBI)",
          url: "https://www.youtube.com/watch?v=-oRKr5xA9N0",
        },
      ],
    },
  ],
};
