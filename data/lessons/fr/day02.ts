import { Lesson } from "../types";

/*
  French translation of day02. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day02: Lesson = {
  id: 2,
  day: 2,
  title: "Visage chaleureux & contact visuel",
  description: "Utilise tes yeux et ton visage pour mettre les gens à l'aise.",
  estimatedDurationMinutes: 15,

  skillName: "Visage chaleureux & contact visuel",
  identityFrame: "Une personne dont le visage paraît calme, ouvert et amical.",

  content: "",

  identityShift:
    "Tu es quelqu'un avec qui les gens se sentent à l'aise.\n\nTon visage est calme.\nTon regard est doux.\n\nTu n'essaies pas d'avoir l'air amical.\nTu es naturellement chaleureux.",

  reflectionPrompts: [
    "Dans quelle conversation vas-tu te concentrer sur ton regard ?",
    "À quel moment ton visage s'est-il senti tendu aujourd'hui ?",
    "Demain je me concentrerai sur : les yeux, le visage ou le sourire.",
  ],

  videos: [
    {
      label: "How to Hold Eye Contact",
      url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
    },
    {
      label: "Eye Contact Tips for Showing Confidence",
      url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
    },
    {
      label: "Improve your Smile in 7 Ways",
      url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
    },
    {
      label: "Practicing Eye Contact",
      url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Les gens voient ton visage avant d'entendre tes mots.\nHier tu as entraîné le calme à l'intérieur. Aujourd'hui tu le montres à l'extérieur.\nUn visage chaleureux crée du lien.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Ton visage ne montre pas toujours ce que tu ressens.\nTu peux te sentir amical, mais ton visage peut paraître tendu ou distrait. Les gens font confiance à ce qu'ils voient.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La chaleur est une compétence qui s'entraîne.\nRegard doux. Mâchoire détendue. Sourire naturel.\nCalme à l'intérieur + visage chaleureux = confiance.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Établis un contact visuel calme",
      description: "Regarde les gens de façon naturelle.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Regarde quelqu'un pendant 2 à 4 secondes.",
            "Garde ton visage détendu.",
            "Regarde sur le côté.",
            "Regarde de nouveau.",
            "Répète sans forcer.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le contact visuel aide les gens à se sentir vus, mais fixer met mal à l'aise.\nLe but est de regarder, se détendre et revenir naturellement.",
        },
        {
          type: "paragraph",
          title: "Exemple",
          text: "Quand quelqu'un commence à parler, regarde-le avec un visage détendu.\nAprès quelques secondes, jette un œil sur le côté, puis reviens vers lui.\nC'est plus calme que de fixer.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton contact visuel t'a-t-il semblé calme ou tendu ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un regard calme inspire la confiance.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Hold Eye Contact",
          url: "https://www.youtube.com/watch?v=wDS10Qv9y1U",
        },
      ],
    },
    {
      id: 2,
      title: "Détends ton visage",
      description: "Garde ton visage calme et ouvert.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant (3 min)",
          items: [
            "Détends ta mâchoire.",
            "Adoucis ton regard.",
            "Laisse ton visage se calmer.",
            "Tiens quelques secondes.",
            "Répète 3 fois.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un visage tendu paraît fermé, et les gens le ressentent.\nUne mâchoire détendue et un regard doux montrent le calme sans un mot.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton visage se sent-il plus détendu ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ton visage a dit le calme avant même que tu parles.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eye Contact Tips for Showing Confidence",
          url: "https://www.youtube.com/watch?v=8OGDhlUvSK4",
        },
      ],
    },
    {
      id: 3,
      title: "Fais un vrai sourire",
      description: "Rends ton sourire naturel.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant (3 min)",
          items: [
            "Fais un faux sourire.",
            "Pense à quelque chose d'agréable.",
            "Laisse tes yeux sourire aussi.",
            "Ressens la différence.",
            "Tiens pendant 5 secondes.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un faux sourire n'utilise que la bouche et paraît forcé.\nUn vrai sourire utilise tes yeux. Il paraît chaleureux et naturel.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le sourire t'a-t-il semblé vrai ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ce sourire était vrai, et ça se voit.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improve your Smile in 7 Ways",
          url: "https://www.youtube.com/watch?v=OseaZX6-q9A&t=70s",
        },
      ],
    },
    {
      id: 4,
      title: "Mets-le en pratique dans une vraie conversation",
      description: "Montre de la chaleur dans tes conversations.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Dans 3 conversations aujourd'hui",
          items: [
            "Garde le contact visuel",
            "Garde ton visage doux",
            "Ajoute un petit sourire",
          ],
        },
        {
          type: "callout",
          title: "Si c'est difficile",
          text: "Vas-y petit à petit.\nTu n'as pas besoin d'être parfait.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Qu'est-ce qui a été le plus facile : les yeux, le visage ou le sourire ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Déjà plus chaleureux, et ça se voit.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Practicing Eye Contact",
          url: "https://www.youtube.com/watch?v=aZmlS7n7Re4",
        },
      ],
    },
  ],
};
