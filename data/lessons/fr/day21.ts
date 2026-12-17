import { Lesson } from "../types";

/*
  French translation of day21. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day21: Lesson = {
  id: 21,
  day: 21,
  title: "Écoute les émotions",
  description: "Entends l'émotion sous les mots.",
  estimatedDurationMinutes: 15,

  skillName: "Boucle d'empathie",
  identityFrame:
    "Une personne qui fait sentir aux autres qu'ils sont entendus, compris et en sécurité.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui écoute les émotions, pas seulement les faits.\nTu n'essaies pas de réparer les gens.\nTu remarques l'émotion.\nTu reformules avec soin.\nTu invites à un partage plus profond.\nC'est une écoute empathique.",

  reflectionPrompts: [
    "Quelle émotion ai-je remarquée le plus clairement aujourd'hui ?",
    "Comment la reformulation a-t-elle changé la conversation ?",
    "Ai-je écouté sans essayer de réparer trop vite ?",
    "Demain je me concentrerai sur : l'émotion, la pause ou les questions ouvertes.",
  ],

  videos: [
    {
      label: "Active Empathy",
      url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
    },
    {
      label: "Empathetic Listening Skills",
      url: "https://www.youtube.com/watch?v=lO1gpzakbik",
    },
    {
      label: "Presenting Body Language - Listening Tips",
      url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
    },
    {
      label: "6 Reflective Listening Skills Combined - Chris Voss",
      url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "La connexion commence par ta façon d'écouter.\nLe jour 20 tu as terminé l'Expression. Maintenant tu commences le module Connexion.\nAujourd'hui tu écoutes non seulement les mots, mais aussi l'émotion qui se cache dessous.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Beaucoup de gens écoutent les faits mais manquent l'émotion.\nIls préparent leur réponse ou donnent des conseils trop vite. Quand les émotions sont manquées, la confiance reste superficielle.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Les gens s'ouvrent quand ils se sentent compris.\nTu n'as pas besoin de les réparer. Remarque, reformule doucement et pose une question ouverte.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Remarque l'émotion",
      description: "Écoute l'émotion, pas seulement le contenu.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écoute leurs mots.",
            "Observe leur ton, leur rythme et la tension du visage.",
            "Remarque les soupirs, les pauses ou une énergie basse.",
            "Demande-toi : que pourraient-ils ressentir ?",
            "Ne réponds pas encore. Remarque d'abord.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens ne communiquent pas qu'avec des mots.\nLe ton, le rythme et l'énergie montrent l'émotion qui se cache dessous. Ne devine pas avec certitude, remarque simplement.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« La semaine a été longue. »\n\nTu remarques :\nVoix lente. Petit soupir. Épaules qui tombent.\n\nTu penses :\n« Ils se sentent peut-être fatigués ou débordés. »\n\nTu ne réagis pas encore. Tu remarques l'émotion d'abord.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu remarqué quelque chose au-delà des mots ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as vu l'émotion avant les mots.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Active Empathy",
          url: "https://www.youtube.com/watch?v=1Evwgu369Jw",
        },
      ],
    },
    {
      id: 2,
      title: "Reformule, puis pose une question ouverte",
      description:
        "Reformule ce qu'ils ressentent, puis pose une question ouverte.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Laisse-les finir.",
            "Fais une pause d'une respiration.",
            "Reformule ce qu'ils pourraient ressentir ou vouloir dire.",
            "Pose une question ouverte.",
            "Reste concentré sur eux.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une simple reformulation aide les gens à se sentir compris.\nEnsuite, une question ouverte leur donne l'espace d'en dire plus.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« Tout a paru trop lourd ces derniers temps. »\n\nTu dis :\n« On dirait que ça a été accablant. »\n\nPuis tu demandes :\n« Qu'est-ce qui te prend le plus d'énergie ? »\n\nUne courte reformulation. Une simple question ouverte.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ont-ils dit plus après ta reformulation ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ils se sont sentis entendus, et ils ont dit plus.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empathetic Listening Skills",
          url: "https://www.youtube.com/watch?v=lO1gpzakbik",
        },
      ],
    },
    {
      id: 3,
      title: "Soutiens avec ton corps",
      description: "Utilise un langage corporel doux qui met en sécurité.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Adoucis ton visage.",
            "Penche-toi légèrement en avant.",
            "Garde tes épaules détendues.",
            "Hoche lentement la tête une fois.",
            "Utilise de petits encouragements comme : Je vois.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ton corps peut aider l'autre à se sentir en sécurité.\nQuand ton corps est calme, ton écoute paraît plus sincère.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils partagent quelque chose de difficile.\n\nToi :\n• Garde un contact visuel calme\n• Penche-toi légèrement en avant\n• Hoche la tête une fois\n• Dis : « Je vois. »\n\nTu n'interromps pas. Tu restes immobile et présent.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton corps a-t-il aidé le moment à paraître plus sûr ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ton corps a écouté lui aussi.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Presenting Body Language - Listening Tips",
          url: "https://www.youtube.com/watch?v=wAeA17zCQNQ",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise la pause de 2 secondes",
      description: "Fais une pause avant de reformuler.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Laisse-les finir de parler.",
            "Attends 1 à 2 secondes.",
            "Prends une respiration silencieuse.",
            "Reformule ce que tu as entendu.",
            "Pose une question ouverte si nécessaire.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une petite pause montre de la patience.\nElle t'empêche d'intervenir trop vite et rend ta réponse plus réfléchie.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils finissent de parler.\n\nTu attends une respiration.\n\nPuis tu dis :\n« Ça a l'air vraiment frustrant. »\n\nLa pause t'empêche de réagir trop vite. Elle rend ta réponse plus réfléchie.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La pause a-t-elle rendu ta réponse plus calme et plus réfléchie ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une respiration silencieuse a montré une vraie attention.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "6 Reflective Listening Skills Combined - Chris Voss",
          url: "https://www.youtube.com/watch?v=wQwP4j0AqmU",
        },
      ],
    },
  ],
};
