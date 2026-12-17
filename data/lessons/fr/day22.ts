import { Lesson } from "../types";

/*
  French translation of day22. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day22: Lesson = {
  id: 22,
  day: 22,
  title: "Repère les signaux sociaux",
  description: "Remarque ce que les gens montrent au-delà de leurs mots.",
  estimatedDurationMinutes: 15,

  skillName: "Lire l'ambiance",
  identityFrame:
    "Une personne qui remarque le ton, le langage corporel et les changements émotionnels avec attention.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui voit l'interaction dans son ensemble.\nTu n'essaies pas de suranalyser les gens.\nTu remarques les changements vite.\nTu lis l'ambiance avec attention.\nTu réponds à ce qui est vraiment là.\nC'est la conscience sociale.",

  reflectionPrompts: [
    "Quel décalage ai-je remarqué aujourd'hui ?",
    "Comment la pièce se sentait-elle : chaleureuse, neutre ou tendue ?",
    "Ai-je répondu avec douceur au lieu de supposer ?",
    "Demain je me concentrerai sur : le ton, la posture ou le décalage.",
  ],

  videos: [
    {
      label: "How to Read Anyone Instantly",
      url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
    },
    {
      label: "Social Cues: Definition and Examples",
      url: "https://www.youtube.com/watch?v=v1p2waysAcA",
    },
    {
      label: "How to Read People: Decode 7 Body Language Cues",
      url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
    },
    {
      label: "Reflective Listening Skills",
      url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Les gens communiquent rarement avec les mots seuls.\nLe jour 21 tu as écouté les émotions. Aujourd'hui tu remarques les signaux autour des mots : le ton, le langage corporel et les changements émotionnels.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Si tu n'entends que les mots, tu peux manquer le message complet.\nQuelqu'un peut dire qu'il va bien alors que son ton ou sa posture montre autre chose.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La communication a des couches. Les mots. Le ton. Le corps.\nQuand ils s'accordent, le message est clair. Quand ils ne s'accordent pas, ralentis et prête attention doucement.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Lis les trois couches",
      description: "Regarde les mots, le ton et le corps ensemble.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écoute ce qu'ils disent.",
            "Remarque comment ils le disent.",
            "Observe ce que leur corps montre.",
            "Demande-toi si les couches s'accordent.",
            "Réponds lentement si quelque chose semble anormal.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les mots ne sont qu'une partie de la communication.\nLe ton et le corps montrent l'aisance, l'hésitation, le stress ou l'ouverture. Les trois couches ensemble t'en disent plus.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« Ouais, c'est bon. »\n\nTu remarques :\nTon plat. Épaules crispées. Peu de contact visuel.\n\nTu penses :\n« Les mots ont l'air corrects, mais quelque chose peut encore clocher. »\n\nLis les trois couches avant de répondre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Les mots, le ton et le corps s'accordaient-ils tous ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as capté ce que les mots ne disaient pas.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read Anyone Instantly",
          url: "https://www.youtube.com/watch?v=eXR7p56acDM&t=7s",
        },
      ],
    },
    {
      id: 2,
      title: "Lis la température sociale",
      description: "Ressens l'énergie émotionnelle de la pièce.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais une pause avant de te joindre.",
            "Demande-toi : est-ce chaleureux, neutre ou tendu ?",
            "Remarque les visages, le volume et la posture des corps.",
            "Ajuste ton énergie au moment.",
            "Entre calmement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Chaque pièce a un ton émotionnel.\nQuand tu remarques la température sociale, tu peux entrer avec la bonne énergie.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu entres dans une pièce.\nLes gens sont silencieux. Les visages ont l'air sérieux. Personne ne plaisante.\n\nTu n'entres pas avec une énergie bruyante.\nTu commences calme et mesuré.\n\nLire l'ambiance t'aide à entrer plus en douceur.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Lire l'ambiance t'a-t-il aidé à entrer plus en douceur ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as lu l'ambiance avant de parler.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Social Cues: Definition and Examples",
          url: "https://www.youtube.com/watch?v=v1p2waysAcA",
        },
      ],
    },
    {
      id: 3,
      title: "Repère un décalage",
      description: "Remarque quand les mots et les signaux ne s'accordent pas.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Guette les réponses tardives.",
            "Remarque une énergie basse avec des mots positifs.",
            "Remarque une tension pendant un accord.",
            "Demande-toi ce qu'il pourrait y avoir en dessous.",
            "Reste curieux au lieu de certain.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Parfois les mots disent une chose, mais le ton ou le corps en dit une autre.\nUn décalage ne te dit pas exactement ce que quelqu'un ressent. Il te dit seulement de ralentir et de remarquer davantage.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« Bien sûr, je peux faire ça. »\n\nMais tu remarques :\nUne pause d'abord. Mâchoire crispée. Énergie basse.\n\nLes mots disent oui.\nLe corps montre peut-être de l'hésitation.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu remarqué un décalage sans sauter à une conclusion ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as repéré l'hésitation sans la juger.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Read People: Decode 7 Body Language Cues",
          url: "https://www.youtube.com/watch?v=eOoCe3An4VE",
        },
      ],
    },
    {
      id: 4,
      title: "Réponds avec douceur",
      description: "Reconnais ce que tu remarques sans pression.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Utilise un langage doux.",
            "Nomme ce que tu remarques légèrement.",
            "Laisse de la place pour te tromper.",
            "Demande s'ils veulent en parler.",
            "Accepte leur réponse.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Remarquer un signal n'est utile que si ta réponse met en sécurité.\nUn langage doux invite à l'honnêteté sans pression.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu remarques qu'ils ont l'air incertains.\nTu dis :\n« Tu as l'air un peu incertain. Tu veux qu'on en parle ? »\n\nOu :\n« Je me trompe peut-être, mais ça a l'air un peu frustrant. »\n\nTu remarques avec douceur. Tu laisses de l'espace.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta réponse a-t-elle paru douce plutôt que sous pression ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Remarquer avec douceur a gagné un peu plus de confiance.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Reflective Listening Skills",
          url: "https://www.youtube.com/watch?v=Loh8nYQdOCQ",
        },
      ],
    },
  ],
};
