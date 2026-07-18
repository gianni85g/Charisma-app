import { Lesson } from "../types";

/*
  French translation of day07. Faithful 1:1 of the English source (same
  structure, same block/step counts; step 3 has no per-step video, matching EN).
  Flashcards, quiz, and habits live in data/flashcards/fr, data/quizzes/fr,
  data/habits/fr. Video labels stay in English (real YouTube titles).
*/
export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Positionne-toi bien",
  description: "Tiens-toi d'une façon ouverte et confortable.",
  estimatedDurationMinutes: 15,

  skillName: "Positionnement calme",
  identityFrame: "Une personne qui utilise l'espace avec calme et naturel.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui utilise l'espace naturellement.\nTu n'envahis pas.\nTu ne te fermes pas.\nTu te positionnes pour que les autres se sentent à l'aise.\nC'est l'aisance calme.",

  reflectionPrompts: [
    "Quel choix de positionnement m'a le plus aidé aujourd'hui ?",
    "À quel moment la distance a-t-elle semblé inconfortable ?",
    "Demain je me concentrerai sur : l'angle, les barrières ou l'espace personnel.",
  ],

  videos: [
    {
      label: "7 Tips to Attract the Right People",
      url: "https://www.youtube.com/watch?v=ggibBdWkGro",
    },
    {
      label: "Nonverbal Code: Proxemics",
      url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
    },
    {
      label: "Proxemics in Nonverbal Communication",
      url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "L'espace entre les personnes change le ressenti d'une interaction.\nLe jour 6 tu as entraîné une voix calme. Aujourd'hui tu entraînes un positionnement calme.\nLa distance, l'angle et l'espace ouvert rendent une conversation plus facile.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "De petites erreurs de positionnement créent de la pression.\nTrop près met mal à l'aise, trop de face paraît intense, et des objets devant ton corps paraissent fermés.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Un bon usage de l'espace paraît ouvert, pas forcé.\nUn léger angle paraît plus facile. Un corps ouvert paraît plus chaleureux. Moins de pression crée plus de lien.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Tiens-toi légèrement de biais",
      description: "Tourne-toi un peu au lieu de faire face directement.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Tourne ton corps d'environ 30 à 45 degrés.",
            "Garde ta tête et ton regard vers la personne.",
            "Garde ta poitrine ouverte.",
            "Détends tes épaules.",
            "Remarque si l'interaction paraît plus facile.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Faire face directement à quelqu'un peut paraître intense.\nUn léger angle réduit la pression tout en montrant ton attention.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Au lieu de te tenir directement face à face, tiens-toi légèrement de biais tout en écoutant.\nCela peut rendre le moment moins intense et plus naturel.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le léger angle a-t-il rendu l'interaction plus facile ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as réduit la pression sans perdre le lien.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Tips to Attract the Right People",
          url: "https://www.youtube.com/watch?v=ggibBdWkGro",
        },
      ],
    },
    {
      id: 2,
      title: "Enlève les barrières",
      description: "Garde l'espace entre vous plus ouvert.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Éloigne ton téléphone ou des objets de ta poitrine.",
            "Décroise les bras.",
            "Garde tes mains visibles.",
            "Détends tes épaules.",
            "Garde l'avant de ton corps ouvert.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les objets et les positions fermées du corps créent de la distance.\nUn espace ouvert rend ta présence plus chaleureuse.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tenir un téléphone près de ta poitrine peut paraître fermé.\nLe baisser ou le poser plus loin rend ton corps plus ouvert.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton corps a-t-il paru plus ouvert après avoir enlevé la barrière ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu ta présence plus ouverte et abordable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Nonverbal Code: Proxemics",
          url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
        },
      ],
    },
    {
      id: 3,
      title: "Penche-toi un peu",
      description: "Penche-toi légèrement en avant pour montrer ton intérêt.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Penche-toi légèrement en avant depuis les hanches.",
            "Garde tes épaules détendues.",
            "Tiens quelques secondes en écoutant.",
            "Garde ton visage doux.",
            "Reviens à une position neutre et détendue.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un léger penchant en avant montre ton attention.\nTrop paraît intense, mais un peu fait sentir à l'autre qu'il est entendu.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Quand quelqu'un partage quelque chose d'important, penche-toi un peu et écoute.\nCe petit mouvement peut l'aider à sentir ton attention.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le penchant a-t-il paru naturel, ou trop intense ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as montré ton intérêt sans forcer.",
          variant: "win",
        },
      ],
    },
    {
      id: 4,
      title: "Trouve la bonne distance",
      description: "Laisse assez d'espace pour le moment.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Commence à environ une longueur de bras.",
            "Observe le langage corporel de l'autre personne.",
            "Si elle se recule, laisse plus d'espace.",
            "Si elle se rapproche, tu peux rester là ou t'aligner un peu.",
            "Garde ton corps ouvert et détendu.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La distance change le confort.\nTrop près met mal à l'aise, trop loin donne une impression de déconnexion. La bonne distance aide les gens à se détendre.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Si quelqu'un recule ou s'écarte, laisse-lui plus d'espace.\nLa conversation peut devenir plus détendue tout de suite.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La distance a-t-elle été confortable pour vous deux ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as aidé l'autre personne à se sentir plus à l'aise avec toi.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Proxemics in Nonverbal Communication",
          url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
        },
      ],
    },
  ],
};
