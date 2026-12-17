import { Lesson } from "../types";

/*
  French translation of day04. Faithful 1:1 of the English source (same
  structure, same block/step counts; steps 3-4 have no per-step video, matching
  EN). Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day04: Lesson = {
  id: 4,
  day: 4,
  title: "Immobilité calme",
  description: "Utilise l'immobilité pour que tes mots aient plus de force.",
  estimatedDurationMinutes: 15,

  skillName: "Mouvement maîtrisé",
  identityFrame: "Une personne qui reste immobile et bouge avec intention.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui bouge avec intention.\nTu ne bouges pas par tension.\nTu bouges quand ça sert ton message.\nLa maîtrise calme devient ta présence par défaut.",

  reflectionPrompts: [
    "Quel petit mouvement ai-je remarqué en premier aujourd'hui ?",
    "Qu'est-ce qui m'a aidé à l'arrêter ?",
    "À quel moment l'immobilité a-t-elle renforcé mon message ?",
    "Dans ma prochaine conversation, quand vais-je faire une pause avant de parler ?",
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "La maîtrise calme inspire l'assurance.\nLe jour 3 tu as entraîné une posture calme. Aujourd'hui tu élimines les petits mouvements qui l'affaiblissent.\nPlus de maîtrise paraît souvent plus assuré que plus de mouvement.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "De petits mouvements nerveux détournent l'attention de tes mots.\nToucher ton visage, agiter une jambe ou avoir les mains agitées peut te faire paraître tendu, même quand ton message est bon.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "L'immobilité montre une maîtrise calme.\nLes orateurs calmes ne bougent pas par tension. Ils bougent avec intention, puis reviennent à l'immobilité.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Arrête ton tic principal",
      description:
        "Repère ton tic principal, puis remplace-le par une position de repos calme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis le mouvement que tu fais le plus : ta jambe, tes mains, ton visage ou un stylo.",
            "Pose les deux pieds à plat sur le sol.",
            "Détends tes épaules. Pose tes mains sur le bureau ou près de ton ventre.",
            "Reste immobile 60 secondes pendant que tu écoutes.",
            "Si tu ressens l'envie de bouger, expire lentement et détends ta mâchoire.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un petit tic se répète jusqu'à distraire les gens.\nLe but n'est pas de te figer. C'est de remarquer le mouvement et de revenir au calme.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique aujourd'hui",
          variant: "insight",
          text: "Dans deux conversations aujourd'hui, fais un seul geste si tu en as besoin. Puis reviens à ta position de repos.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "As-tu remarqué ton tic principal avant qu'il prenne le dessus ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Moins de tension visible, plus de calme.",
        },
      ],
      videos: [
        {
          label: "6 Body Language Gestures that Make You Appear Nervous",
          url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
        },
      ],
    },
    {
      id: 2,
      title: "Utilise des points d'appui",
      description: "Rends ton corps stable avant que l'agitation commence.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Pose légèrement tes avant-bras sur la table, ou le bout de tes doigts sur tes cuisses.",
            "Garde une main immobile pendant que l'autre fait un petit geste.",
            "Éloigne ton téléphone et ton stylo hors de portée.",
            "Vérifie ta mâchoire, tes épaules et tes jambes. Expire lentement et détends-toi.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un corps stable bouge moins.\nQuand ton corps se sent soutenu, tu parais plus calme et te concentres mieux sur la conversation.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique aujourd'hui",
          variant: "insight",
          text: "Dans une réunion ou une conversation, garde ton corps soutenu et tes épaules détendues.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Ton corps s'est-il senti plus stable et plus calme ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu l'as repéré avant que ça commence.",
        },
      ],
      videos: [
        {
          label: "Avoid Fidgeting with your Hands",
          url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
        },
      ],
    },
    {
      id: 3,
      title: "Utilise des gestes clairs",
      description: "Fais moins de gestes et rends-les clairs.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis ton point clé avant de parler.",
            "Fais un seul geste clair pour l'appuyer.",
            "Parle lentement et maintiens le geste un instant.",
            "Laisse tes mains revenir au repos.",
            "Si un mouvement désordonné commence, marque une pause d'une respiration et continue.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gestes clairs servent ton message. Les gestes répétés ou aléatoires distraient.\nLe meilleur geste appuie un point, puis s'arrête.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Tu énumères trois priorités. Compte-les calmement sur tes doigts. Puis laisse tes mains au repos.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Ton geste a-t-il appuyé le point au lieu d'en détourner l'attention ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Moins de gestes rendent ton message plus fort.",
        },
      ],
    },
    {
      id: 4,
      title: "Bouge, pause, parle",
      description: "Sépare le mouvement de la parole.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Bouge d'abord.",
            "Marque une pause d'une respiration.",
            "Parle clairement.",
            "Reviens à l'immobilité entre les phrases.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Si tu bouges et parles en même temps, les gens remarquent les deux.\nL'immobilité avant de parler rend tes mots plus faciles à suivre. Une courte pause dit : ce point compte.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Tu t'avances vers le tableau. Pause. Puis explique. Les gens se concentrent sur tes mots.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "La pause a-t-elle rendu tes mots plus clairs ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Ça, c'est la maîtrise calme.",
        },
      ],
    },
  ],

  videos: [
    {
      label: "6 Body Language Gestures that Make You Appear Nervous",
      url: "https://www.youtube.com/watch?v=vGnfCwuk7zs",
    },
    {
      label: "Avoid Fidgeting with your Hands",
      url: "https://www.youtube.com/shorts/OZiHL3M-eb0",
    },
  ],
};
