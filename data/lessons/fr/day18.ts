import { Lesson } from "../types";

/*
  French translation of day18. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day18: Lesson = {
  id: 18,
  day: 18,
  title: "Parle clairement et avec crédibilité",
  description:
    "Utilise un langage précis et équilibré auquel les gens peuvent se fier.",
  estimatedDurationMinutes: 15,

  skillName: "Langage crédible",
  identityFrame:
    "Une personne dont les mots paraissent clairs, ancrés et crédibles.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un dont les mots paraissent solides.\nTu n'essaies pas de paraître impressionnant.\nTu parles avec des détails précis.\nTu parais juste, pas dramatique.\nTu rends l'étape suivante claire.\nC'est une communication claire et digne de confiance.",

  reflectionPrompts: [
    "Quel mot vague ai-je remplacé aujourd'hui ?",
    "Ai-je nommé le risque calmement ?",
    "Ai-je rendu l'étape suivante claire ?",
    "Demain je me concentrerai sur : les détails précis, l'équité ou les étapes suivantes.",
  ],

  videos: [
    {
      label: "How I learned to Speak with more Clarity",
      url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
    },
    {
      label: "How to Speak Clearly and Confidently with Logical Main Points",
      url: "https://www.youtube.com/watch?v=JlQX916AeXY",
    },
    {
      label: "How to Communicate Clearly and Confidently with Plain Language",
      url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
    },
    {
      label:
        "How to Communicate Clearly and Confidently Using Concise Sentences",
      url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Un langage précis construit la confiance.\nLe jour 17 tu as rendu tes histoires plus claires. Aujourd'hui tu rends ta communication de tous les jours plus crédible.\nQuand les gens peuvent imaginer ce que tu veux dire, ils font plus confiance à tes mots.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Des mots vagues créent le doute.\nEn faire trop paraît risqué, un langage abstrait paraît faible. Si les gens ne peuvent pas se l'imaginer, ils risquent de ne pas y croire.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "La clarté et l'équilibre créent la crédibilité.\nSois précis. Nomme le risque calmement. Donne l'étape suivante.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Remplace les mots vagues",
      description: "Échange les mots généraux contre des mots précis.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque une formulation vague.",
            "Demande-toi : qu'est-ce que je veux dire exactement ?",
            "Remplace-la par un nom, un chiffre, une date ou une action précis.",
            "Redis-la clairement.",
            "Enlève les mots en trop qui affaiblissent le point.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les mots vagues obligent les gens à travailler plus pour te comprendre.\nQuand les gens peuvent imaginer le point, ils y font confiance plus vite.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Vague :\n« On devrait régler ça bientôt. »\n\nClair :\n« Réglons ça d'ici demain matin. »\n\nVague :\n« Améliorer le processus. »\n\nClair :\n« Réduire le formulaire de 5 étapes à 3. »\n\nDes mots précis sont plus faciles à imaginer et à croire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le message était-il plus facile à imaginer après l'avoir rendu précis ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as rendu tes mots plus clairs et plus forts.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How I learned to Speak with more Clarity",
          url: "https://www.youtube.com/watch?v=npsJwLk5vjU",
        },
      ],
    },
    {
      id: 2,
      title: "Utilise preuve, risque, étape suivante",
      description: "Équilibre l'optimisme et le réalisme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Donne une preuve.",
            "Nomme un risque.",
            "Propose une étape suivante.",
            "Garde chaque partie courte.",
            "Utilise un langage calme et factuel.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un message crédible a besoin d'équilibre.\nQue du positif, ça ressemble à un argumentaire de vente. Que des problèmes, ça paraît bloqué. Preuve, risque et étape suivante créent la confiance.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Preuve :\n« Le nouveau processus a réduit les retards la semaine dernière. »\n\nRisque :\n« Il reste un risque de confusion pendant la transition. »\n\nÉtape suivante :\n« Testons-le d'abord avec une seule équipe. »\n\nCela paraît équilibré, pas présomptueux.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton message a-t-il paru équilibré plutôt que présomptueux ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Équilibré paraît crédible.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Speak Clearly and Confidently with Logical Main Points",
          url: "https://www.youtube.com/watch?v=JlQX916AeXY",
        },
      ],
    },
    {
      id: 3,
      title: "Nomme le risque calmement",
      description: "Nomme les inconvénients sans dramatiser.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Nomme l'inconvénient calmement.",
            "Évite d'accuser une personne.",
            "Utilise un langage factuel.",
            "Garde un ton stable.",
            "Avance vers l'étape suivante.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens crédibles ne cachent pas le risque.\nIls le nomment calmement, alors ils paraissent réalistes plutôt que dramatiques.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "En accusant :\n« C'est un problème parce que l'équipe n'a pas livré à temps. »\n\nCalme :\n« On a un souci de timing ici, et on doit équilibrer vitesse et qualité. »\n\nUn langage calme garde la conversation stable.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta formulation a-t-elle gardé la conversation plus calme et plus utile ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Des mots stables, une pièce stable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently with Plain Language",
          url: "https://www.youtube.com/watch?v=kUWDTMT8JYg",
        },
      ],
    },
    {
      id: 4,
      title: "Rends l'étape suivante claire",
      description: "Termine par une action claire.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Dis l'action.",
            "Dis qui va la faire.",
            "Dis quand elle doit avoir lieu.",
            "Tiens-t'en à une seule phrase claire.",
            "Vérifie que la prochaine action est évidente.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une bonne communication crée du mouvement.\nQuand les gens connaissent l'action, le responsable et le timing, le message est facile à mettre en œuvre.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Flou :\n« Faisons avancer ça bientôt. »\n\nClair :\n« J'envoie le brouillon aujourd'hui, et tu peux le relire d'ici demain après-midi. »\n\nUne étape suivante claire facilite l'action.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Tout le monde a-t-il pu voir clairement la prochaine action ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as facilité l'action.",
          variant: "win",
        },
      ],
      videos: [
        {
          label:
            "How to Communicate Clearly and Confidently Using Concise Sentences",
          url: "https://www.youtube.com/watch?v=g-SoYFXk0A8",
        },
      ],
    },
  ],
};
