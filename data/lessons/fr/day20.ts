import { Lesson } from "../types";

/*
  French translation of day20. Faithful 1:1 of the English source (same
  structure, 4 steps; step 1 uses a bullets block for the self-rating list).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day20: Lesson = {
  id: 20,
  day: 20,
  title: "Termine le module 2 : Expression",
  description:
    "Fais le point sur tes outils de parole et combine-les dans de vraies situations.",
  estimatedDurationMinutes: 15,

  skillName: "Intégration de l'expression",
  identityFrame:
    "Une personne qui utilise la voix, la structure et le langage corporel naturellement dans de vraies situations.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui communique avec une maîtrise calme.\nTu n'essaies pas de tout utiliser à la fois.\nTu utilises tes points forts naturellement.\nTu améliores tes points faibles étape par étape.\nTu restes posé sous pression.\nC'est une expression intégrée.",

  reflectionPrompts: [
    "Quelle compétence d'expression m'a le plus aidé aujourd'hui ?",
    "Quelle compétence a disparu sous pression ?",
    "Ai-je combiné un point fort avec une compétence plus faible ?",
    "Demain je me concentrerai sur un outil que je veux garder plus solide.",
  ],

  videos: [
    {
      label: "9 Habits for Clearer Speaking",
      url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
    },
    {
      label: "The 110 Techniques of Communication and Public Speaking | TEDx",
      url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
    },
    {
      label: "How to Speak with Confidence 6 Tips",
      url: "https://www.youtube.com/watch?v=tt6kECewfIU",
    },
    {
      label: "5 Speaking Traps that Make Smart People Look Insecure",
      url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Tu as entraîné les outils essentiels de l'expression.\nLa voix, les pauses, les gestes, la fluidité, la structure, les histoires, le langage crédible, la clarté de groupe.\nAujourd'hui tu les réunis dans de vraies situations.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Il est plus facile de s'entraîner à une seule compétence à part que de l'utiliser dans une vraie conversation.\nSous pression, les vieilles habitudes reviennent. Tu peux te précipiter, trop expliquer ou oublier de faire une pause.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La vraie expression, c'est l'intégration.\nUtilise un point fort. Ajoute une compétence plus faible. Reste naturel.\nC'est ainsi que l'expression devient fiable.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Fais le point sur tes compétences d'expression",
      description: "Vois ce qui est solide et ce qui s'efface sous pression.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Note-toi de 1 à 5, maintenant",
          items: [
            "Variété vocale",
            "Pauses et parole nette",
            "Langage corporel clair",
            "Fluidité de conversation",
            "Connexion honnête",
            "Structure claire",
            "Récit court",
            "Langage crédible",
            "Clarté de groupe",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Faire le point montre ton vrai niveau.\nCertaines compétences paraissent naturelles maintenant, d'autres disparaissent sous pression. C'est normal. Choisis un point fort et une compétence plus faible.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Quelle compétence est la plus solide ? Laquelle disparaît sous pression ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Maintenant tu connais tes points forts et tes points faibles.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "9 Habits for Clearer Speaking",
          url: "https://www.youtube.com/watch?v=PiNN-HmHu7A",
        },
      ],
    },
    {
      id: 2,
      title: "Combine un point fort et un point faible",
      description: "Utilise deux compétences ensemble dans une conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une compétence d'expression qui te paraît solide.",
            "Choisis une compétence plus faible que tu veux améliorer.",
            "Utilise les deux dans une conversation à faible enjeu.",
            "Garde la compétence plus faible petite.",
            "Reste naturel.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Essayer d'utiliser toutes les compétences à la fois crée une surcharge.\nTon point fort te donne de la stabilité pendant que la compétence plus faible s'améliore.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Compétence forte : structure claire.\nCompétence plus faible : les pauses.\n\nTu expliques ton point clairement et tu ajoutes une courte pause avant ta phrase clé.\n\nUne compétence forte aide à soutenir une compétence plus faible.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La compétence forte a-t-elle rendu la plus faible plus facile à utiliser ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Deux compétences ont fonctionné comme une seule.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The 110 Techniques of Communication and Public Speaking | TEDx",
          url: "https://www.youtube.com/watch?v=K0pxo-dS9Hc",
        },
      ],
    },
    {
      id: 3,
      title: "Reste clair face à l'opposition",
      description: "Reste calme et structuré quand on te conteste.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais une pause d'une seconde.",
            "Garde ton corps ouvert.",
            "Reconnais la préoccupation brièvement.",
            "Reviens à ton point clairement.",
            "Termine par une étape suivante calme.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "L'expression est mise à l'épreuve quand quelqu'un te conteste.\nUne pause, un langage corporel ouvert et une structure claire te gardent posé plutôt que sur la défensive.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Quelqu'un dit :\n« Je ne pense pas que ce timing fonctionne. »\n\nTu fais une pause et tu dis :\n« Je comprends la préoccupation sur le timing. C'est logique. Je pense quand même qu'on devrait avancer et ajuster si besoin. »\n\nTu restes calme, mais tu restes clair.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Es-tu resté calme et clair en même temps ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "L'opposition est venue, et tu es resté clair.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Speaking Traps that Make Smart People Look Insecure",
          url: "https://www.youtube.com/watch?v=9Uzvqk4Q4LM",
        },
      ],
    },
    {
      id: 4,
      title: "Choisis une compétence pour la semaine prochaine",
      description:
        "Concentre-toi sur une compétence pour progresser plus vite.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis ta compétence d'expression la moins bien notée.",
            "Écris un plan simple du type si-alors.",
            "Garde le plan petit.",
            "Utilise-le demain dans une vraie situation.",
            "Fais le point sur ce qui s'est passé ensuite.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Essayer de tout améliorer à la fois crée une surcharge.\nUne seule compétence à travailler donne à ton cerveau une cible claire. Un petit focus crée des progrès réguliers.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Plan si-alors :\n« Si je commence à parler trop vite, alors je ferai une pause avant ma phrase suivante. »\n\nAutre exemple :\n« Si j'explique un point, alors j'utiliserai contexte, problème et étape suivante. »\n\nUn seul objectif clair t'aide à progresser plus vite.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton objectif est-il simple et réaliste ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un petit plan vaut mieux que dix objectifs vagues.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak with Confidence 6 Tips",
          url: "https://www.youtube.com/watch?v=tt6kECewfIU",
        },
      ],
    },
  ],
};
