import { Lesson } from "../types";

/*
  French translation of day09. Faithful 1:1 of the English source (same
  structure, same block/step counts; step 3 has no per-step video, matching EN).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day09: Lesson = {
  id: 9,
  day: 9,
  title: "Miroir naturel",
  description:
    "Aligne-toi en douceur pour que les conversations soient plus faciles et plus naturelles.",
  estimatedDurationMinutes: 15,

  skillName: "Miroir en douceur",
  identityFrame:
    "Une personne qui met les autres à l'aise par un alignement doux et naturel.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui crée du confort sans le forcer.\nTu ne copies pas les gens.\nTu remarques leur rythme et tu les rejoins en douceur.\nLes gens se sentent détendus avec toi.",

  reflectionPrompts: [
    "À quel moment l'alignement a-t-il paru naturel aujourd'hui ?",
    "Quel signal a été le plus facile à refléter ?",
    "À quel moment a-t-il paru forcé ?",
    "Demain, quel élément vais-je refléter en premier ?",
  ],

  videos: [
    {
      label: "How to Build Rapport | Tony Robbins",
      url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
    },
    {
      label: "Mirroring / Chris Voss",
      url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
    },
    {
      label: "Social Mirroring Example",
      url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Un alignement doux crée du confort.\nLe jour 8 tu as appris à écouter en profondeur. Aujourd'hui tu rends ta présence encore plus agréable.\nTu ne copies pas les gens. Tu rejoins doucement leur rythme.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Certaines conversations paraissent rigides parce que l'énergie ne s'accorde pas.\nUne personne parle vite tandis que l'autre parle lentement. Quand le rythme est trop différent, le lien est plus difficile.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Les gens se détendent quand l'autre paraît familier et facile.\nAligne-toi sur un petit signal : la posture, le rythme, le ton ou l'énergie.\nGarde-le subtil, différé et respectueux.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Reflète le langage corporel en douceur",
      description: "Reflète un signal corporel lentement et naturellement.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque un signal : la posture, l'inclinaison ou l'angle de la tête.",
            "Attends 2 à 3 secondes.",
            "Reflète-le légèrement, pas à l'identique.",
            "Garde ton corps détendu.",
            "Reviens au neutre quand ça paraît naturel.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Quand tu reflètes doucement un signal corporel, l'interaction paraît plus familière.\nLe but est le confort, pas la copie.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "La personne se penche en avant en parlant.\nAprès quelques secondes, tu te penches légèrement en avant aussi.\nTu gardes ça petit pour que ça paraisse naturel.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "L'alignement a-t-il paru naturel, ou forcé ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as rendu la conversation plus facile sans la forcer.",
        },
      ],
      videos: [
        {
          label: "How to Build Rapport | Tony Robbins",
          url: "https://www.youtube.com/watch?v=-9uHBEGpJm4",
        },
      ],
    },
    {
      id: 2,
      title: "Reflète le style de voix",
      description: "Reflète un signal vocal : le rythme, le ton ou l'énergie.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque à quelle vitesse la personne parle.",
            "Remarque son ton : doux, stable ou énergique.",
            "Choisis un signal à refléter.",
            "Ajuste légèrement, pas radicalement.",
            "Reviens à ta voix naturelle quand le moment change.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le rythme de la voix influence à quel point une conversation est agréable.\nUn alignement vocal doux aide la conversation à couler.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "La personne parle lentement et calmement.\nTu ralentis un peu et adoucis ton ton.\nLe flux devient plus facile.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Ta voix s'est-elle sentie plus connectée à son rythme ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Ta voix a rendu la conversation plus naturelle.",
        },
      ],
      videos: [
        {
          label: "Mirroring / Chris Voss",
          url: "https://www.youtube.com/shorts/U8ZmB4pWlAs",
        },
      ],
    },
    {
      id: 3,
      title: "Reflète l'énergie",
      description: "Ajuste ton énergie sans te perdre.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque si son énergie est calme, neutre ou vive.",
            "Ajuste ton énergie légèrement vers la sienne.",
            "Garde ta voix et ton corps détendus.",
            "Reste naturel.",
            "N'exagère pas.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Trop d'énergie paraît intense. Trop peu paraît distant.\nRejoins son énergie à mi-chemin sans devenir quelqu'un d'autre.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "La personne est détendue et parle lentement.\nTu baisses ton intensité et ralentis un peu ton rythme.\nLa conversation paraît plus fluide.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Ton énergie a-t-elle aidé la conversation à paraître plus équilibrée ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as créé de l'aisance en t'accordant au rythme émotionnel du moment.",
        },
      ],
    },
    {
      id: 4,
      title: "Garde le miroir naturel",
      description:
        "Utilise un ou deux signaux, puis reviens à ton propre style.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis un signal corporel ou un signal vocal.",
            "Attends 2 à 3 secondes avant de refléter.",
            "Reflète-le légèrement.",
            "Remarque si la conversation paraît plus facile.",
            "Reviens à ton style naturel.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le miroir fonctionne mieux quand il est petit et respectueux.\nSi tu copies trop, ça paraît faux. Crée de l'aisance tout en restant naturel.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "La personne parle calmement et se tient légèrement en avant.\nTu ralentis un peu et te penches légèrement en avant.\nPuis tu reviens à ta posture naturelle.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "As-tu reflété légèrement sans paraître faux ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as rendu la conversation facile tout en restant toi-même.",
        },
      ],
      videos: [
        {
          label: "Social Mirroring Example",
          url: "https://www.youtube.com/watch?v=EV_ewfdViKM",
        },
      ],
    },
  ],
};
