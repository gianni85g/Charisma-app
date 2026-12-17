import { Lesson } from "../types";

/*
  French translation of day05. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day05: Lesson = {
  id: 5,
  day: 5,
  title: "Reste calme sous pression",
  description: "Fais une pause, respire et choisis ta réponse.",
  estimatedDurationMinutes: 15,

  skillName: "Calme sous pression",
  identityFrame: "Une personne qui reste calme et choisit comment répondre.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui ne réagit pas tout de suite.\nTu fais une pause.\nTu respires.\nTu choisis ta réponse.\nLe calme sous pression fait partie de qui tu es.",

  reflectionPrompts: [
    "À quel moment un reset m'a-t-il le plus aidé aujourd'hui ?",
    "Quel reset a le mieux fonctionné pour moi ?",
    "Où vais-je faire une pause plus tôt demain ?",
  ],

  videos: [
    {
      label: "The 5-4-3-2-1 Method",
      url: "https://www.youtube.com/watch?v=30VMIEmA114",
    },
    {
      label: "Progressive Muscle Relaxation Training",
      url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
    },
    {
      label: "Emotion Identification",
      url: "https://www.youtube.com/watch?v=INdkaV_94wM",
    },
    {
      label:
        "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
      url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Tu as appris à calmer ton corps, ton visage, ta posture et tes mouvements.\nMais le calme est plus difficile quand la pression monte.\nAujourd'hui tu apprends à faire une pause tôt, à te recentrer vite et à choisir ta réponse.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Le stress commence souvent petit.\nPoitrine serrée. Pensées rapides. L'envie de réagir.\nSi tu ne le remarques pas tôt, ton corps prend le dessus avant que ton esprit choisisse.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Les personnes calmes ne réagissent pas tout de suite.\nElles font une pause, se recentrent et répondent.\nDes moments différents demandent des resets différents.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Utilise le reset 5-4-3-2-1",
      description: "Ramène ton esprit au présent.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Nomme 5 choses que tu vois.",
            "Nomme 4 choses que tu ressens.",
            "Nomme 3 choses que tu entends.",
            "Nomme 2 choses que tu sens.",
            "Nomme 1 chose que tu goûtes.",
            "Prends une respiration lente.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Quand ton esprit s'emballe, il est difficile de répondre clairement.\nCe reset ramène ton attention à l'instant présent. Utilise-le avant un appel, une réunion ou une conversation difficile.",
        },
        {
          type: "callout",
          title: "Si c'est difficile",
          text: "Si tu ne trouves pas d'odeur ou de goût, nomme simplement une chose que tu remarques dans ton corps ou ta respiration.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton attention s'est-elle sentie plus présente après le reset ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as ramené ton esprit au présent.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 5-4-3-2-1 Method",
          url: "https://www.youtube.com/watch?v=30VMIEmA114",
        },
      ],
    },
    {
      id: 2,
      title: "Relâche la tension du corps",
      description: "Aide ton corps à se détendre vite.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Monte tes épaules et tiens 3 secondes.",
            "Relâche-les lentement.",
            "Serre le poing et tiens 3 secondes.",
            "Détends ta main.",
            "Crispe doucement ton visage 3 secondes.",
            "Relâche.",
            "Prends une respiration lente.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La pression apparaît souvent d'abord dans le corps.\nContracte doucement, relâche lentement. Le relâchement apprend à ton corps ce qu'est le calme.",
        },
        {
          type: "callout",
          title: "Mets-le en pratique aujourd'hui",
          text: "Avant un moment social, utilise ce reset si ton corps est crispé.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Tes épaules, ta mâchoire ou tes mains se sont-elles senties plus détendues ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as aidé ton corps à revenir au calme.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Progressive Muscle Relaxation Training",
          url: "https://www.youtube.com/watch?v=ihO02wUzgkc",
        },
      ],
    },
    {
      id: 3,
      title: "Nomme l'émotion",
      description:
        "Remarque l'émotion pour qu'elle devienne plus facile à gérer.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Marque une pause d'une respiration.",
            "Demande-toi : qu'est-ce que je ressens en ce moment ?",
            "Nomme-le avec un mot simple.",
            "Dis-le doucement dans ta tête.",
            "Prends une autre respiration lente.",
            "Puis continue calmement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les émotions fortes deviennent plus difficiles à gérer quand elles restent floues.\nUn mot sincère suffit. Tu n'as pas besoin du mot parfait.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Avant de parler, tu remarques : je me sens nerveux.\nLe nommer t'aide à rester lucide au lieu de réagir automatiquement.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Nommer l'émotion l'a-t-il rendue plus claire ou moins intense ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as compris l'émotion au lieu d'y réagir.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Emotion Identification",
          url: "https://www.youtube.com/watch?v=INdkaV_94wM",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise STOP",
      description: "Fais une pause avant de réagir.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant : la méthode STOP",
          items: [
            "S : Stop.",
            "T : Prends une respiration lente.",
            "O : Observe tes pensées et tes émotions.",
            "P : Poursuis calmement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une réaction rapide peut empirer un moment.\nUne courte pause te donne l'espace de choisir une meilleure réponse.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Quelqu'un te coupe la parole.\nTu t'arrêtes, respires, remarques l'émotion et réponds calmement.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Mets-le en pratique aujourd'hui",
          text: "Utilise STOP une fois aujourd'hui quand tu ressens l'envie de réagir vite.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La pause t'a-t-elle aidé à choisir ta réponse ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as fait une pause avant de réagir.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "The Neuroscience of Breath: How to Use Breathing to Control Emotions",
          url: "https://www.youtube.com/watch?v=rPXuhXndOZc",
        },
      ],
    },
  ],
};
