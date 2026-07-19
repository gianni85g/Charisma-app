import { Lesson } from "../types";

/*
  French translation of day14. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day14: Lesson = {
  id: 14,
  day: 14,
  title: "Fais avancer la conversation",
  description: "Garde une conversation fluide, de façon calme et naturelle.",
  estimatedDurationMinutes: 15,

  skillName: "Fluidité de conversation",
  identityFrame: "Une personne qui rend la conversation facile et naturelle.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui fait avancer la conversation naturellement.\nTu n'essaies pas d'impressionner.\nTu écoutes pour repérer des fils intéressants.\nTu partages brièvement.\nTu relances en douceur après un silence.\nC'est une conversation calme et facile.",

  reflectionPrompts: [
    "Quel fil a créé la meilleure conversation aujourd'hui ?",
    "À quel moment ai-je trop parlé ou trop questionné ?",
    "Quelle phrase de relance a aidé après un silence ?",
    "Demain je me concentrerai sur : suivre un fil, faire écho, partager ou relancer.",
  ],

  videos: [
    {
      label: "Conversational Threading",
      url: "https://www.youtube.com/shorts/UefHuE41N4w",
    },
    {
      label: "Master Labels, Mirrors & Questions - Chris Voss",
      url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
    },
    {
      label: "Conversation Flow",
      url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
    },
    {
      label: "If You Run Out of Things to Say, Play This Simple Game",
      url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Une bonne conversation paraît facile, pas forcée.\nLe jour 13 tu as entraîné un langage corporel clair. Aujourd'hui tu entraînes la fluidité de conversation.\nTu n'as pas besoin de choses parfaites à dire. Tu as besoin de repérer un fil et de continuer à partir de là.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Beaucoup de gens en font trop dans une conversation.\nTrop de questions, trop de paroles, ou la panique quand un silence apparaît. Trop d'effort rend la conversation rigide.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une conversation naturelle suit des fils.\nTu écoutes, tu choisis un détail et tu continues à partir de là.\nDes commentaires simples, des questions légères et de brefs partages gardent le flux en mouvement.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Suis un seul fil",
      description:
        "Choisis une partie de ce qu'ils ont dit et continue là-dessus.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écoute leur phrase.",
            "Repère 2 ou 3 fils possibles.",
            "Choisis un fil.",
            "Fais un court commentaire.",
            "Pose une question légère à ce sujet.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La plupart des phrases t'offrent plus d'une direction.\nChoisir un seul fil garde le flux simple et naturel au lieu de dispersé.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« Je suis allé en randonnée ce week-end, mais il s'est mis à pleuvoir. »\n\nFils possibles :\nLa randonnée\nLe week-end\nLa pluie\n\nTu en choisis un :\n« La randonnée sous la pluie, ça a l'air plutôt sympa au fond. Où es-tu allé ? »\n\nUn seul fil suffit.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Choisir un seul fil a-t-il rendu la conversation plus facile à continuer ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un seul fil a fait avancer la conversation.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversational Threading",
          url: "https://www.youtube.com/shorts/UefHuE41N4w",
        },
      ],
    },
    {
      id: 2,
      title: "Fais écho à un mot clé",
      description: "Répète un mot important avec intérêt.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écoute pour repérer un mot ou une idée important.",
            "Répète 1 à 3 mots.",
            "Utilise un ton curieux.",
            "Fais une pause après l'écho.",
            "Laisse-les continuer.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Parfois un seul mot suffit à faire continuer quelqu'un.\nQuand tu répètes un mot clé avec un vrai intérêt, l'autre en explique souvent davantage.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« J'ai commencé un nouveau travail la semaine dernière. »\n\nTu dis :\n« Un nouveau travail ? »\n\nIls disent :\n« C'était vraiment stressant en fait. »\n\nTu dis :\n« Vraiment stressant ? »\n\nL'écho les aide à continuer.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ont-ils naturellement dit plus après l'écho ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Deux mots, et ils ont continué à parler.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Master Labels, Mirrors & Questions - Chris Voss",
          url: "https://www.youtube.com/watch?v=XuMsG-PoIPE",
        },
      ],
    },
    {
      id: 3,
      title: "Partage brièvement",
      description: "Ajoute un peu de toi, puis ramène l'attention sur eux.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Réponds à leur sujet par un court souvenir ou une opinion.",
            "Garde ton partage bref.",
            "Évite de monopoliser l'histoire.",
            "Pose une question qui ramène l'attention sur eux.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une conversation est plus agréable quand les deux personnes partagent.\nQue des questions, ça ressemble à un interrogatoire. Parler trop longtemps paraît centré sur soi.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Ils disent :\n« Je vais plus souvent à la salle ces derniers temps. »\n\nTu dis :\n« Cool, j'ai recommencé le mois dernier moi aussi. Ça m'a pris du temps de m'y remettre. Quel genre d'entraînements fais-tu ? »\n\nTu partages un peu, puis tu leur redonnes la conversation.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton partage a-t-il paru équilibré, pas centré sur toi ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un court partage a gardé l'équilibre.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Conversation Flow",
          url: "https://www.youtube.com/watch?v=pmXwCU4sSkA",
        },
      ],
    },
    {
      id: 4,
      title: "Relance la conversation",
      description: "Relance en douceur quand la conversation retombe.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Accepte le silence un instant.",
            "Remarque l'environnement ou la situation partagée.",
            "Fais une observation simple.",
            "Relie-la à une question légère.",
            "Reste détendu.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le silence est normal.\nTu n'as pas besoin de combler chaque moment de calme. Une observation simple relance le flux sans pression.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "La conversation retombe.\nTu ne te précipites pas.\nTu regardes autour de toi et tu dis :\n« C'est vraiment agréable ici, en fait. Tu es déjà venu ? »\n\nUne observation simple donne à la conversation un nouveau point de départ.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le silence a-t-il paru moins gênant quand tu l'as accepté d'abord ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Le silence est venu, et tu es resté détendu.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "If You Run Out of Things to Say, Play This Simple Game",
          url: "https://www.youtube.com/watch?v=QXiAPiw7vfc",
        },
      ],
    },
  ],
};
