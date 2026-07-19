import { Lesson } from "../types";

/*
  French translation of day25. Faithful 1:1 of the English source (same
  structure, 4 steps, each with one per-step video). Flashcards, quiz, and
  habits live in data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video
  labels stay in English (real YouTube titles).
*/
export const day25: Lesson = {
  id: 25,
  day: 25,
  title: "Parle avec une conviction calme",
  description:
    "Dis des choses qui ont du sens de façon simple, honnête et posée.",
  estimatedDurationMinutes: 15,

  skillName: "Parole qui a du sens",
  identityFrame:
    "Une personne dont les mots paraissent honnêtes, clairs et posés.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un dont les mots paraissent vrais et posés.\nTu n'essaies pas de paraître impressionnant.\nTu ralentis avant de dire quelque chose d'important.\nTu parles depuis ta vérité personnelle.\nTu gardes le sens simple et clair.\nC'est la conviction calme.",

  reflectionPrompts: [
    "Quelle phrase a paru la plus honnête aujourd'hui ?",
    "Ai-je dit une chose claire ou trop de choses ?",
    "Ai-je laissé la phrase faire son effet avant d'expliquer davantage ?",
    "Demain je me concentrerai sur : ralentir, parler personnellement ou faire court.",
  ],

  videos: [
    {
      label: "How to Speak with Meaning [TED-Ed]",
      url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
    },
    {
      label: "Communication Skills - Deep Conversations",
      url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
    },
    {
      label: "Positive Communication with I Statement",
      url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
    },
    {
      label: "How to Speak with Conviction",
      url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Le sens ne vient pas des grands mots.\nLe jour 24 tu as appris à rester stable sous la pression. Aujourd'hui tu dis quelque chose de vrai avec cette même stabilité.\nUne phrase honnête, dite calmement, peut paraître plus forte qu'une longue explication.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Quand les gens veulent paraître profonds, ils en disent souvent trop.\nIls sur-expliquent ou se cachent derrière des mots vagues, et le vrai point se perd.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Tu n'as pas besoin de paraître profond ou dramatique. Tu as besoin de paraître vrai.\nRalentis, assume ton point de vue, dis une chose claire et laisse-la faire son effet.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Prépare le moment",
      description:
        "Ralentis ton corps avant de dire quelque chose d'important.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Avant ton point clé, prends une respiration lente.",
            "Commence ta première phrase un peu plus lentement que d'habitude.",
            "Dis une phrase claire.",
            "Fais une pause après la phrase.",
            "Ne te précipite pas pour en dire plus.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens écoutent plus attentivement quand ton rythme change avec intention.\nSi tu te précipites dans une phrase importante, ça peut paraître nerveux. Un début calme la rend plus forte.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Le groupe parle vite et saute d'une idée à l'autre.\n\nTu prends une respiration lente.\n\n« Je pense qu'on rend ça plus compliqué que nécessaire. »\n\nPuis tu fais une pause.\nLe début plus lent aide les gens à remarquer ton point.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu ralenti avant la phrase importante au lieu de t'y précipiter ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu tes mots plus faciles à remarquer.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Meaning [TED-Ed]",
          url: "https://www.youtube.com/watch?v=PJKeLD-vMvo",
        },
      ],
    },
    {
      id: 2,
      title: "Pars de ce qui est vrai",
      description: "Commence à partir de ton vrai point de vue.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis un vrai point de vue que tu as.",
            "Commence par une formule simple comme : Ce que je vois, c'est…",
            "Ou : Ce qui compte pour moi ici, c'est…",
            "Dis ton point dans un langage simple.",
            "Fais court.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une parole sincère commence par l'appropriation.\nTu n'as pas besoin de parler pour tout le monde. Tu as seulement besoin de parler clairement pour toi-même.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un ami te demande ce que tu penses d'un projet.\n\nAu lieu de :\n« Ouais, c'est bien. »\n\nTu dis :\n« Ce qui compte pour moi, c'est de garder ça simple. Je préférerais ne pas trop charger la journée. »\n\nTa réponse est plus claire, et il est plus facile d'y répondre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu commencé à partir de ton vrai point de vue au lieu de paraître vague ou neutre ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu ton message plus honnête.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Communication Skills - Deep Conversations",
          url: "https://www.youtube.com/watch?v=sHeFWHpmHSM",
        },
      ],
    },
    {
      id: 3,
      title: "Utilise une phrase en « je »",
      description: "Assume ton point de vue directement.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque quand tu es sur le point de dire : nous tous, tout le monde ou les gens.",
            "Remplace-le par : je pense, je ressens, j'ai remarqué ou j'ai besoin.",
            "Dis ton vrai point de vue.",
            "Garde la phrase calme.",
            "Évite un langage accusateur.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les phrases en « je » paraissent plus vraies que les affirmations générales.\nElles t'aident à parler clairement sans accuser ni parler pour tout le monde, donc ton point de vue est plus facile à croire.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu ne comprends pas l'étape suivante en réunion.\n\nAu lieu de :\n« Ça n'a aucun sens. »\n\nTu dis :\n« Je ne suis pas au clair sur l'étape suivante. J'ai besoin d'un peu plus de détails. »\n\nLa deuxième version est plus directe et plus utile.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu parlé depuis ta propre expérience au lieu de te cacher derrière un langage général ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as paru plus direct et digne de confiance.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Positive Communication with I Statement",
          url: "https://www.youtube.com/watch?v=gG25Kq_3gmg",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise une idée de 20 secondes",
      description: "Dis une chose qui a du sens de façon courte et claire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une idée, pas trois.",
            "Dis-la en une phrase claire.",
            "Ajoute un court exemple si besoin.",
            "Fais une pause après le point.",
            "Arrête-toi avant de trop expliquer.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un message court paraît souvent plus fort qu'un long.\nQuand tu dis trop de choses, l'auditeur manque le point principal.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ton groupe complique trop une présentation.\n\nTu dis :\n« Je pense qu'on devrait garder ça simple. La dernière fois qu'on a utilisé moins de points, les gens nous ont compris plus vite. »\n\nPuis tu t'arrêtes.\nLe message est court, clair et facile à mettre en action.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu limité le message à une seule idée claire ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu ton point plus fort en le gardant court.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Conviction",
          url: "https://www.youtube.com/watch?v=BzPxrBQ4wUU",
        },
      ],
    },
  ],
};
