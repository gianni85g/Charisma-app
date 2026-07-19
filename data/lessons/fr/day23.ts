import { Lesson } from "../types";

/*
  French translation of day23. Faithful 1:1 of the English source (same
  structure, same block/step counts; step 4 has no per-step video, matching EN).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day23: Lesson = {
  id: 23,
  day: 23,
  title: "Aligne-toi et guide en douceur",
  description:
    "Aligne le rythme et l'énergie de façon naturelle pour que les gens se sentent plus à l'aise.",
  estimatedDurationMinutes: 15,

  skillName: "Calibrage naturel",
  identityFrame:
    "Une personne qui s'ajuste naturellement aux autres sans se perdre.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui s'ajuste avec aisance.\nTu n'essaies pas d'imiter.\nTu t'alignes naturellement.\nTu guides en douceur.\nTu restes authentique.\nC'est l'aisance sociale naturelle.",

  reflectionPrompts: [
    "À quel moment l'alignement a-t-il paru naturel aujourd'hui ?",
    "À quel moment a-t-il paru forcé ?",
    "Suis-je resté authentique en m'ajustant ?",
    "Demain je me concentrerai sur : le corps, la voix ou l'énergie.",
  ],

  videos: [
    {
      label: "Mirroring someone's cue",
      url: "https://www.youtube.com/shorts/DErSg-bNJko",
    },
    {
      label:
        "The Mirroring Technique: The Secret to Building Instant Connection",
      url: "https://www.youtube.com/watch?v=hs7il71k4e8",
    },
    {
      label: "Mirroring | Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Le confort grandit quand ton énergie correspond au moment.\nLe jour 22 tu as remarqué les signaux sociaux. Aujourd'hui tu utilises ces signaux pour t'aligner légèrement et guider en douceur.\nTu ne copies pas les gens. Tu t'ajustes avec soin.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Trop de décalage crée des frictions. Trop de copie paraît faux.\nSi ton énergie est loin de celle de l'autre, la conversation paraît plus difficile qu'elle ne devrait.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une connexion naturelle commence par le calibrage.\nRemarque leur rythme, aligne-toi sur un petit signal et guide l'énergie en douceur si besoin.\nLe but est le confort, pas le contrôle.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Reflète un signal corporel",
      description: "Aligne-toi légèrement sur un signal physique.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque un signal : la posture, l'inclinaison ou l'angle de la tête.",
            "Attends 2 à 3 secondes.",
            "Aligne-toi légèrement dessus.",
            "Garde ton corps détendu.",
            "Reviens au neutre plus tard.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les signaux corporels rendent une conversation plus familière.\nUn seul petit signal suffit à créer du confort sans paraître faux.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils se penchent un peu en avant en écoutant.\nTu attends un instant, puis tu te penches légèrement en avant aussi.\n\nTu t'alignes sur un petit signal.\nPas sur tout.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "L'interaction a-t-elle paru plus fluide sans paraître fausse ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Du confort, sans dire un mot.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring someone's cue",
          url: "https://www.youtube.com/shorts/DErSg-bNJko",
        },
      ],
    },
    {
      id: 2,
      title: "Reflète un signal vocal",
      description: "Aligne-toi sur le rythme, le ton ou l'énergie.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écoute avant de répondre.",
            "Remarque leur rythme, leur ton ou leur énergie.",
            "Choisis un signal à refléter.",
            "Ajuste légèrement.",
            "Reviens à ta voix naturelle quand le moment change.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le rythme de la voix influence à quel point une conversation est facile.\nUn petit alignement vocal aide la conversation à couler.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils parlent lentement et calmement.\nTu réponds un peu plus lentement et tu adoucis ton ton.\n\nTu t'alignes sur un signal vocal.\nPas sur toute ta personnalité.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta voix a-t-elle été plus facile à suivre pour eux ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "La conversation est devenue plus fluide.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Mirroring Technique: The Secret to Building Instant Connection",
          url: "https://www.youtube.com/watch?v=hs7il71k4e8",
        },
      ],
    },
    {
      id: 3,
      title: "Aligne-toi, puis guide calmement",
      description: "Rejoins d'abord l'énergie, puis guide-la en douceur.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque l'énergie de l'autre personne.",
            "Aligne-toi dessus légèrement un court instant.",
            "Ralentis ta respiration.",
            "Détends tes épaules.",
            "Adoucis ton rythme et ton ton.",
            "Remarque si le moment devient plus calme.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens se détendent plus facilement quand ils se sentent d'abord rejoints.\nSi quelqu'un est tendu, passer directement au calme paraît déconnecté. Aligne-toi brièvement, puis adoucis.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils parlent vite et avec tension.\nTu t'alignes brièvement pour qu'ils se sentent rejoints.\nPuis tu ralentis ton rythme et détends ton ton.\n\nTu rejoins d'abord leur énergie, puis tu la fais doucement redescendre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "L'interaction est-elle devenue plus calme sans que tu la forces ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu les as d'abord rejoints, puis tu as apaisé le moment.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Mirroring | Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 4,
      title: "Reste authentique",
      description: "Ajuste-toi sans te perdre.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Demande-toi : est-ce que je me sens encore moi-même ?",
            "Si oui, continue légèrement.",
            "Si non, reviens plus près de ta base naturelle.",
            "Garde ta voix et ton corps détendus.",
            "Concentre-toi sur le confort, pas sur la performance.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le miroir doit toujours te ressembler.\nLe but est le lien, pas la performance.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "L'autre personne est bruyante et animée.\nTu ne copies pas ça à l'identique.\nTu montes un peu ton énergie, mais tu restes naturel.\n\nTu t'ajustes sans te perdre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Es-tu resté vrai en t'ajustant ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu t'es ajusté et tu es resté toi-même.",
          variant: "win",
        },
      ],
    },
  ],
};
