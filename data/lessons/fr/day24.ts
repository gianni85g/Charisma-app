import { Lesson } from "../types";

/*
  French translation of day24. Faithful 1:1 of the English source (same
  structure, 4 steps, each with one per-step video). Flashcards, quiz, and
  habits live in data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video
  labels stay in English (real YouTube titles).
*/
export const day24: Lesson = {
  id: 24,
  day: 24,
  title: "Reste stable sous la pression",
  description: "Remarque les émotions tôt et réponds avec plus de maîtrise.",
  estimatedDurationMinutes: 15,

  skillName: "Stabilité émotionnelle",
  identityFrame:
    "Une personne qui remarque les émotions tôt et répond avec choix.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui reste ancré à l'intérieur.\nTu n'essaies pas de supprimer l'émotion.\nTu remarques les signaux du corps tôt.\nTu vérifies l'histoire avant de réagir.\nTu réponds avec choix.\nC'est une maîtrise émotionnelle calme.",

  reflectionPrompts: [
    "Quel signal du corps est apparu en premier aujourd'hui ?",
    "Quel changement émotionnel ai-je le mieux régulé ?",
    "Ai-je vérifié l'histoire avant de réagir ?",
    "Demain je me concentrerai sur : remarquer, nommer, recadrer ou prendre du recul.",
  ],

  videos: [
    {
      label: "How Do Emotions Influence our Body?",
      url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
    },
    {
      label: "How Healthy People Regulate Their Emotions",
      url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
    },
    {
      label: "Resilience vs. Reactivity: How to Take Control of Your Emotions",
      url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
    },
    {
      label: "The Power of One Assumption [TEDx]",
      url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "La pression commence souvent dans le corps.\nLe jour 23 tu t'es aligné et tu as guidé l'énergie. Aujourd'hui tu guides d'abord ta propre énergie.\nRemarque les signaux émotionnels tôt, fais une pause et choisis une réponse plus stable.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Quand tu manques les premiers signaux, l'émotion prend le dessus.\nTa poitrine se serre, tes pensées s'accélèrent et ta réponse devient automatique.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La conscience crée de l'espace.\nRemarque le signal, nomme l'émotion, vérifie l'histoire, et tu retrouves le choix.\nLa stabilité, ce n'est pas supprimer l'émotion. C'est répondre avec plus de maîtrise.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Cartographie les émotions dans le corps",
      description: "Apprends où les émotions apparaissent physiquement.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Scanne ta poitrine, ton ventre, tes épaules, ta mâchoire et ton visage.",
            "Remarque où la tension apparaît en premier.",
            "Nomme la sensation sans jugement.",
            "Prends une respiration lente.",
            "Attends avant de parler.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les émotions apparaissent dans le corps avant de devenir une réaction complète.\nSi tu attrapes le signal du corps tôt, tu obtiens plus de choix.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Avant de parler, tu remarques :\nPoitrine serrée. Mâchoire serrée.\n\nTu te dis :\n« C'est de la tension. »\n\nTu remarques le signal du corps avant que l'émotion prenne le dessus.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Où tes émotions apparaissent-elles en premier ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Cette fois, tu as attrapé le signal tôt.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Do Emotions Influence our Body?",
          url: "https://www.youtube.com/watch?v=Cy2_pKIQPLA",
        },
      ],
    },
    {
      id: 2,
      title: "Nomme l'émotion",
      description: "Étiquette le ressenti avant qu'il devienne une réaction.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais une pause quand tu sens de la tension.",
            "Demande-toi : qu'est-ce que je ressens ?",
            "Nomme-le en un mot.",
            "Prends une respiration.",
            "Choisis ta prochaine phrase avec soin.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un ressenti est plus difficile à gérer quand il reste flou.\nUn mot simple donne à ton esprit quelque chose de clair sur quoi travailler.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Tu sens ta poitrine se serrer avant de répondre.\n\nTu dis en silence :\n« C'est de la frustration. »\n\nPuis tu respires et tu réponds plus calmement.\nNommer l'émotion t'aide à ralentir la réaction.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Nommer le ressenti l'a-t-il rendu plus facile à gérer ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un mot t'a offert un choix.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How Healthy People Regulate Their Emotions",
          url: "https://www.youtube.com/watch?v=1DmphC3Wozo",
        },
      ],
    },
    {
      id: 3,
      title: "Change l'histoire",
      description: "Change le sens que tu donnes au déclencheur.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque l'histoire négative automatique.",
            "Demande-toi : qu'est-ce qui pourrait être vrai aussi ?",
            "Choisis une explication plus calme.",
            "Prends une respiration lente.",
            "Réponds à partir de l'histoire plus calme.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un pic émotionnel rapide vient de la première histoire que ton esprit se raconte.\nCette histoire est peut-être incomplète. Une explication plus calme adoucit l'émotion.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Histoire automatique :\n« Ils ont ignoré mon message. »\n\nHistoire plus calme :\n« Ils sont peut-être juste occupés en ce moment. »\n\nUne explication plus calme réduit le pic émotionnel.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "L'émotion a-t-elle diminué quand l'histoire a changé ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une histoire plus calme, une réponse plus calme.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "Resilience vs. Reactivity: How to Take Control of Your Emotions",
          url: "https://www.youtube.com/watch?v=Mx2JtZZJFHA",
        },
      ],
    },
    {
      id: 4,
      title: "Vérifie l'histoire d'abord",
      description: "Vérifie le sens au lieu de deviner les pensées.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque la supposition défensive.",
            "Fais une pause avant de réagir.",
            "Utilise une phrase de vérification douce.",
            "Demande : Est-ce que j'ai bien compris ?",
            "Écoute la réponse.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Toute première supposition n'est pas vraie.\nVérifier le sens te garde clair et calme au lieu de créer une tension qui n'était pas nécessaire.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Au lieu de supposer :\n« Ils sont fâchés contre moi. »\n\nTu dis :\n« On dirait que le timing t'inquiète. Est-ce que j'ai bien compris ? »\n\nTu vérifies le sens avant de réagir.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Vérifier l'histoire a-t-il évité une réaction inutile ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as vérifié au lieu de deviner.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Power of One Assumption [TEDx]",
          url: "https://www.youtube.com/watch?v=ALlQ19yKfDo",
        },
      ],
    },
  ],
};
