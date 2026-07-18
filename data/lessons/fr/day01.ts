import { Lesson } from "../types";

/*
  French translation of day01. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits are omitted
  here on purpose — the app reads those from data/flashcards/fr, data/quizzes/fr,
  and data/habits/fr (the inline copies on the English Lesson are only touched by
  the dev browser). Video labels stay in English: they are the real titles of the
  external YouTube videos, which are in English.
*/
export const day01: Lesson = {
  id: 1,
  day: 1,
  title: "Développe une présence calme",
  description: "Le calme est la base d'une communication forte.",
  estimatedDurationMinutes: 15,

  skillName: "Présence calme",
  identityFrame:
    "Une personne qui reste calme et pleinement concentrée dans chaque conversation.",

  content: "",

  identityShift:
    "Tu deviens une personne qui reste calme.\n\nTu ne te précipites pas.\nTu ne réagis pas trop vite.\n\nTu es une personne qui :\n• Maîtrise sa respiration\n• Reste stable\n• Écoute pleinement\n\nLes gens se sentent calmes quand ils te parlent.",

  reflectionPrompts: [
    "Demain, à quel moment prendras-tu une respiration lente ?",
    "Qu'est-ce qui te rappellera de faire une pause ?",
    "De 1 à 5, à quel point t'es-tu senti calme aujourd'hui ?",
  ],

  videos: [
    {
      label: "5 Min Mindful Breathing",
      url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
    },
    {
      label: "Mindful Presence in 5 Minutes [TEDx]",
      url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
    },
    {
      label: "Do this to calm down instantly",
      url: "https://www.youtube.com/watch?v=vErS61fumLc",
    },
    {
      label: "Being Present | Simon Sinek",
      url: "https://www.youtube.com/shorts/KStbD4dRmAc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Le charisme commence par le calme.\nAvant d'entendre tes mots, les gens ressentent comment tu es.\nAujourd'hui tu entraînes la présence calme : être pleinement là, stable et facile à aborder.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "La plupart des gens ne sont qu'à moitié présents dans une conversation.\nIls écoutent, mais ils pensent aussi à quoi dire ensuite.\nQuand ton attention se rompt, le lien se rompt.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La présence calme est une compétence qui s'entraîne, pas un trait de caractère.\nRespiration lente → corps détendu → voix stable → esprit plus clair.\nUne respiration calme crée une présence calme.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Fais 5 minutes de respiration calme",
      description:
        "Utilise la respiration lente pour créer une base calme avant que ta journée commence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Assieds-toi bien droit, dans un endroit calme.",
            "Règle un minuteur de 5 minutes.",
            "Inspire pendant 4 secondes.",
            "Expire pendant 6 secondes.",
            "Détends tes épaules.",
            "Si ton esprit s'égare, reviens doucement à ta respiration.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ta respiration est le moyen le plus rapide de calmer ton corps.\nUn corps plus calme signifie une voix plus stable et un esprit plus clair. Si ton esprit s'égare, c'est normal. Chaque retour à la respiration entraîne la présence.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Après quelques respirations, ton corps se sent-il ne serait-ce qu'un peu plus détendu ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as créé une base calme avant même que la journée commence.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Min Mindful Breathing",
          url: "https://www.youtube.com/watch?v=I-SFdhVwrVA",
        },
      ],
    },
    {
      id: 2,
      title: "Fais un reset avant de parler",
      description: "Commence tes conversations avec une présence calme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une conversation aujourd'hui : un appel, un message, une réunion ou une discussion.",
            "Avant, prends 3 respirations lentes.",
            "Détends tes épaules.",
            'Dis dans ta tête : "Je suis là."',
            "Puis commence à parler.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Beaucoup de gens entrent dans les conversations déjà pressés.\nUn court reset aide ton corps à ralentir avant que tu parles.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "T'es-tu senti plus calme avant de parler ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as commencé la conversation depuis le calme plutôt que la tension.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mindful Presence in 5 Minutes [TEDx]",
          url: "https://www.youtube.com/watch?v=Qy-5hJr-6vU",
        },
      ],
    },
    {
      id: 3,
      title: "Utilise la Pause Puissante",
      description: "Reste calme quand la tension monte.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Quand la tension monte, inspire pendant 4 secondes.",
            "Expire pendant 6 secondes.",
            "Termine la respiration.",
            "Puis parle.",
          ],
        },
        {
          type: "bullets",
          title: "Les signes que tu en as besoin",
          items: [
            "Poitrine serrée",
            "Pensées rapides",
            "L'envie de couper la parole",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La Pause Puissante, c'est une respiration lente avant de parler.\nElle t'aide à rester calme et à penser clairement, surtout quand tu veux réagir trop vite.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta voix t'a-t-elle semblé plus stable ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Rester calme sous pression inspire le respect.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Do this to calm down instantly",
          url: "https://www.youtube.com/watch?v=vErS61fumLc",
        },
      ],
    },
    {
      id: 4,
      title: "Fais du calme une habitude quotidienne",
      description: "Entraîne la présence calme tout au long de ta journée.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis 3 gestes quotidiens simples, comme ouvrir une porte, t'asseoir ou prendre ton téléphone.",
            "Chaque fois que l'un d'eux arrive : prends une respiration lente.",
            "Détends tes épaules.",
            "Ramène ton attention au moment présent.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La présence calme se renforce quand tu la répètes dans les moments ordinaires.\nTu n'as pas besoin d'une situation parfaite. Il te faut juste de petits rappels.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Un geste simple t'a-t-il rappelé de ralentir ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "De petits rappels, une présence calme toute la journée.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Being Present | Simon Sinek",
          url: "https://www.youtube.com/shorts/KStbD4dRmAc",
        },
      ],
    },
  ],
};
