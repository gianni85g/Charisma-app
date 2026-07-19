import { Lesson } from "../types";

/*
  French translation of day30 (Module 3 review / course finale). Faithful 1:1 of
  the English source (same structure, 4 steps; step 1 uses a bullets block for
  the self-rating list). Flashcards, quiz, and habits live in data/flashcards/fr,
  data/quizzes/fr, data/habits/fr. Video labels stay in English (real YouTube
  titles).
*/
export const day30: Lesson = {
  id: 30,
  day: 30,
  title: "Termine le module 3 : Connexion",
  description:
    "Termine le parcours en choisissant ton style, en voyant tes progrès et en gardant une compétence dans la vie quotidienne.",
  estimatedDurationMinutes: 15,

  skillName: "Intégration de l'identité",
  identityFrame:
    "Une personne qui apporte le calme, la chaleur, la clarté et l'influence dans la vie quotidienne.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui ne joue pas ces compétences.\nTu les vis.\nTu apportes le calme dans les conversations.\nTu parles avec plus de clarté.\nTu te connectes avec plus de chaleur.\nTu guides les gens avec respect.\nC'est une communication intégrée.",

  reflectionPrompts: [
    "Quelle compétence me paraît maintenant la plus naturelle ?",
    "Quel genre de communicateur suis-je en train de devenir ?",
    "Quelle compétence vais-je continuer à pratiquer après aujourd'hui ?",
    "Quel moment quotidien me rappellera de l'utiliser ?",
  ],

  videos: [
    {
      label: "How to Become Charismatic",
      url: "https://www.youtube.com/watch?v=a0LJGycCJak",
    },
    {
      label: "Every Type of Charisma Explained",
      url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
    },
    {
      label: "Build Your Personal Charisma",
      url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
    },
    {
      label: "Only 7% of Charisma Comes from Your Words",
      url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "C'est le dernier jour du parcours.\nTu as entraîné la présence, l'expression et la connexion. Maintenant tu choisis ce qui te correspond et tu l'emportes dans la vie quotidienne.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Les compétences s'estompent quand elles restent séparées.\nSi la communication ressemble à une liste de contrôle, elle ne durera pas. Le but maintenant est de rendre les meilleures compétences naturelles.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Ce que tu continues d'utiliser devient une partie de toi.\nNomme ton style, remarque tes progrès et choisis un objectif quotidien. C'est ainsi que la pratique devient identité.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Fais le point sur tes compétences de connexion",
      description: "Regarde en arrière et remarque ce qui s'est amélioré.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Note-toi de 1 à 5, maintenant",
          items: [
            "Écoute empathique",
            "Lecture des signaux sociaux",
            "Miroir et calibrage",
            "Stabilité émotionnelle",
            "Chaleur et clarté",
            "Limites calmes",
            "Désaccord respectueux",
            "Guider sans forcer",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Tu restes motivé quand tu peux voir tes progrès.\nNote-toi honnêtement, remarque ta progression et choisis une compétence à continuer de développer.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu repenses à une conversation récente.\n\nIl y a quelques semaines, tu te précipitais et tu coupais la parole aux gens.\nMaintenant tu remarques que tu fais plus de pauses, que tu écoutes plus longtemps et que tu réponds avec plus de maîtrise.\n\nC'est un vrai progrès, même s'il te reste encore des choses à améliorer.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Quelle compétence de connexion te paraît plus naturelle maintenant qu'avant ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ce progrès est réel, et c'est toi qui l'as construit.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Become Charismatic",
          url: "https://www.youtube.com/watch?v=a0LJGycCJak",
        },
      ],
    },
    {
      id: 2,
      title: "Nomme ton style de communication",
      description: "Choisis des mots qui décrivent ton style naturel.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis 2 ou 3 mots qui te paraissent vrais.",
            "Utilise des mots simples comme calme, chaleureux, clair, posé, réfléchi ou direct.",
            "Complète cette phrase : Mon style est…",
            "Dis-le à voix haute une fois.",
            "Remarque si les mots paraissent naturels.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Quand tu peux nommer ton style, tu peux l'utiliser volontairement.\nTu arrêtes de copier les autres et tu commences à faire confiance à ce qui te correspond.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu choisis les mots calme, clair et chaleureux.\n\nTu dis :\n« Mon style est calme, clair et chaleureux. »\n\nLa phrase paraît simple et vraie.\nÇa te ressemble, ce n'est pas une performance.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Tes mots de style te paraissent-ils vrais et naturels ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ces mots sont les tiens maintenant.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Every Type of Charisma Explained",
          url: "https://www.youtube.com/watch?v=Qtzv-mV7rkI",
        },
      ],
    },
    {
      id: 3,
      title: "Ressens ton style dans le corps",
      description:
        "Utilise la respiration et la posture pour rendre ton style réel.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Assieds-toi droit.",
            "Prends une inspiration lente.",
            "Répète tes mots de style en silence.",
            "Expire et détends ton corps.",
            "Reste avec cette sensation pendant 1 minute.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ton corps apprend par la répétition.\nQuand tu relies tes mots de style à la respiration et à la posture, l'identité commence à paraître naturelle.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu t'assieds droit et tu inspires lentement.\n\nTu te dis :\n« Calme. Clair. Chaleureux. »\n\nEn expirant, tu détends tes épaules et tu adoucis ton visage.\nTon corps commence à s'accorder avec les mots.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton corps a-t-il commencé à se sentir plus aligné avec tes mots de style ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ton corps connaît les mots maintenant.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Build Your Personal Charisma",
          url: "https://www.youtube.com/watch?v=LMu_md_5PQ4",
        },
      ],
    },
    {
      id: 4,
      title: "Choisis ton chemin à long terme",
      description:
        "Choisis une compétence à continuer de pratiquer après le parcours.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une compétence qui a encore besoin d'entraînement.",
            "Choisis un déclencheur quotidien pour elle.",
            "Garde le déclencheur simple et précis.",
            "Décide quand tu feras le point sur tes progrès.",
            "Écris ton plan en une phrase.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Tu n'as pas besoin de continuer à travailler sur tout à la fois.\nUn objectif clair et un déclencheur simple gardent le parcours vivant dans la vie quotidienne.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu choisis de faire une pause avant les phrases importantes.\n\nTon déclencheur est :\n« Avant de dire quelque chose d'important. »\n\nTon point de bilan est :\n« Dimanche prochain. »\n\nMaintenant tu as une façon claire de continuer à t'améliorer après le jour 30.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu une compétence claire et un déclencheur clair à continuer de pratiquer ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as créé un chemin simple pour avancer.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Only 7% of Charisma Comes from Your Words",
          url: "https://www.youtube.com/watch?v=50XmEFHDxyU",
        },
      ],
    },
  ],
};
