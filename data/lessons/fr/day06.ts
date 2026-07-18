import { Lesson } from "../types";

/*
  French translation of day06. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day06: Lesson = {
  id: 6,
  day: 6,
  title: "Voix calme et claire",
  description: "Ralentis, parle clairement et termine bien tes phrases.",
  estimatedDurationMinutes: 15,

  skillName: "Clarté vocale",
  identityFrame: "Une personne dont la voix sonne calme, claire et stable.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui parle avec calme et clarté.\nTu parles sur le souffle.\nTu ralentis.\nTu termines clairement.\nTa voix montre maintenant la maîtrise.",

  reflectionPrompts: [
    "À quel moment parler plus lentement a-t-il rendu mon message plus clair ?",
    "Ai-je terminé le dernier mot clairement ?",
    "À quel moment ai-je remarqué des mots de remplissage ?",
    "Quelle habitude vocale vais-je entraîner demain ?",
  ],

  videos: [
    {
      label: "Breathing Exercises for Confident Public Speaking",
      url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
    },
    {
      label: "The 2 Biggest Benefits of Pausing",
      url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
    },
    {
      label: "Downward Inflection",
      url: "https://www.youtube.com/watch?v=27X3f8vzM20",
    },
    {
      label: "Train Your Voice to Sound Deep and Powerful",
      url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Tu as entraîné le calme dans ton corps, ton visage et ta posture.\nMaintenant tu entraînes ta façon de sonner.\nAujourd'hui tu t'exerces à parler avec stabilité, clarté et maîtrise.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Les gens entendent l'assurance dans ta voix, pas seulement dans tes mots.\nUn débit précipité, des fins de phrase montantes et des mots de remplissage font paraître un message fort peu sûr.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Les orateurs calmes n'ont pas besoin de parler plus fort.\nIls ralentissent. Ils font des pauses. Ils terminent clairement.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Parle sur le souffle",
      description: "Dis une courte phrase à chaque expiration.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant (3 min)",
          items: [
            "Détends ta mâchoire.",
            "Prends une inspiration silencieuse.",
            "Dis une courte phrase sur l'expiration.",
            "Fais une pause et attends la prochaine inspiration.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Quand tu parles avec le souffle, ta voix sonne plus calme.\nÇa t'aide aussi à éviter de te précipiter.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique",
          text: "Dis une courte phrase sur un souffle. Pause. Puis dis la phrase suivante sur le souffle suivant.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ta voix sonne calme et stable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Breathing Exercises for Confident Public Speaking",
          url: "https://www.youtube.com/watch?v=dyIoUMwD7Xw",
        },
      ],
    },
    {
      id: 2,
      title: "Ralentis un peu",
      description: "Parle un peu plus lentement pour sonner plus clair.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant (3 min)",
          items: [
            "Enregistre une courte présentation.",
            "Réécoute-la.",
            "Redis-la un peu plus lentement que d'habitude.",
            "Ajoute une petite pause après chaque idée principale.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Quand tu ralentis un peu, les gens écoutent plus attentivement.\nAu début ça peut te sembler trop lent. C'est normal. Pour les autres, ça sonne clair et calme.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique",
          text: "Première version : Salut je suis Alex et je travaille dans le marketing.\nDeuxième version : Salut. Je suis Alex. Je travaille dans le marketing.\nLa version plus lente sonne plus claire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une parole claire sonne plus assurée.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 2 Biggest Benefits of Pausing",
          url: "https://www.youtube.com/watch?v=_L4VGA1EiXk",
        },
      ],
    },
    {
      id: 3,
      title: "Termine le dernier mot",
      description: "Termine ta phrase sur un ton plus bas.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant (3 min)",
          items: [
            "Dis : Voici mon plan.",
            "Baisse le ton sur plan.",
            "Dis : Je m'en occupe.",
            "Baisse le ton sur occupe.",
            "Termine complètement le dernier mot avant de reprendre ton souffle.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Des fins montantes peuvent sonner peu sûres.\nUne fin plus basse sonne plus claire et plus sûre.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique",
          text: "Compare ces deux fins.\nÇa pourrait marcher ?\nÇa pourrait marcher.\nLa deuxième sonne plus sûre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu sonnes plus sûr.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Downward Inflection",
          url: "https://www.youtube.com/watch?v=27X3f8vzM20",
        },
      ],
    },
    {
      id: 4,
      title: "Une pause plutôt que des mots de remplissage",
      description:
        "Utilise une courte pause à la place des mots de remplissage.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant (3 min)",
          items: [
            "Repère ton mot de remplissage le plus fréquent.",
            "Quand tu le sens venir, ferme les lèvres.",
            "Fais une pause d'une seconde.",
            "Continue avec une phrase claire.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les mots de remplissage affaiblissent ton message.\nUne courte pause le renforce.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique",
          text: "Au lieu de dire : euh, je pense...\ntu fais une pause et dis : je pense...\nLa pause sonne plus forte.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Le silence rend tes mots plus forts.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Train Your Voice to Sound Deep and Powerful",
          url: "https://www.youtube.com/watch?v=ixaozqMjJ5w",
        },
      ],
    },
  ],
};
