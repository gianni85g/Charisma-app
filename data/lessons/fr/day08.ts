import { Lesson } from "../types";

/*
  French translation of day08. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Écoute pour comprendre",
  description:
    "Écoute pleinement, reformule simplement et pose une question ouverte.",
  estimatedDurationMinutes: 15,

  skillName: "Écoute profonde",
  identityFrame:
    "Une personne qui écoute si bien que les autres se sentent compris.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui fait sentir aux autres qu'ils sont compris.\nTu ne te précipites pas pour répondre.\nTu restes avec la personne qui parle.\nUne attention calme crée du lien.",

  reflectionPrompts: [
    "À quel moment quelqu'un s'est-il détendu parce que j'ai écouté pleinement ?",
    "À quel moment ai-je eu envie d'interrompre ?",
    "Quelle question ouverte a créé un échange plus profond ?",
    "Demain, où vais-je utiliser reformuler, puis demander ?",
  ],

  videos: [
    {
      label: "Barriers to Effective Listening Skills Top 6",
      url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
    },
    {
      label: "Active Listening Skills",
      url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
    },
    {
      label: "5 Ways to Listen Better [TED]",
      url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
    },
    {
      label: "The Art of Listening",
      url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "L'écoute transforme la présence en lien.\nTu as entraîné le calme dans ton corps, ton visage, ta voix et ton espace. Maintenant tu utilises ce calme pour vraiment écouter.\nLe charisme commence souvent par bien écouter, pas par bien parler.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "La plupart des gens écoutent en préparant ce qu'ils vont dire ensuite.\nIls interrompent, veulent régler trop vite ou ramènent la conversation à eux. L'autre entend tes mots mais ne se sent pas compris.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Écouter vraiment, c'est rester avec la personne avant de répondre.\nPause. Reformule ce que tu as entendu. Puis pose une question ouverte.\nQuand les gens se sentent entendus, ils se détendent et te font plus confiance.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Reformule, puis demande",
      description:
        "Laisse-la finir, reformule une fois, puis pose une question ouverte.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Laisse la personne finir de parler.",
            "Attends calmement 1 à 2 secondes.",
            "Reformule ce que tu as entendu en une phrase.",
            "Pose une question ouverte.",
            "Garde l'attention sur elle.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Si ton esprit est plein de ta propre réponse, tu passes à côté de ce que l'autre veut dire.\nLa reformulation montre que tu l'as entendu.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Un ami dit : Le travail a été stressant.\nTu dis : On dirait que ça s'est vite alourdi.\nPuis tu demandes : Quelle partie te pèse le plus en ce moment ?",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "As-tu reformulé avant de partager ton propre avis ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as montré une attention calme. Les gens se sentent compris quand tu restes avec eux.",
        },
      ],
      videos: [
        {
          label: "Barriers to Effective Listening Skills Top 6",
          url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
        },
      ],
    },
    {
      id: 2,
      title: "Montre ton écoute avec ton corps",
      description: "Utilise ton corps pour montrer une attention calme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais face à la personne, épaules détendues.",
            "Garde le contact visuel 3 à 4 secondes.",
            "Détourne brièvement le regard, puis reviens.",
            "Hoche la tête une fois ou dis : Je vois.",
            "Fais une pause d'une respiration avant de répondre.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ton corps montre ton attention avant tes mots.\nQuand ton corps est calme, tes mots paraissent plus sincères.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Tu restes immobile, hoches la tête une fois et la laisses finir.\nPuis tu reformules calmement.\nTon attention est plus facile à croire.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Ton corps a-t-il montré une attention calme pendant qu'elle parlait ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Ton corps calme aide l'autre à se sentir en sécurité pour continuer.",
        },
      ],
      videos: [
        {
          label: "Active Listening Skills",
          url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
        },
      ],
    },
    {
      id: 3,
      title: "Reformule les faits et les émotions",
      description:
        "Montre que tu comprends à la fois la situation et l'émotion.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Redis un fait.",
            "Nomme une émotion possible.",
            "Vérifie si tu as bien compris.",
            "Pose une question ouverte.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les faits montrent que tu comprends ce qui s'est passé. Les émotions montrent que tu comprends la personne.\nLes gens se sentent plus compris quand tu reformules les deux.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Ton collègue dit : Le client a ajouté de nouvelles tâches.\nTu dis : Donc la charge a augmenté tard. Ça a l'air stressant. J'ai bien compris ?\nPuis tu demandes : Qu'est-ce qui est le plus difficile maintenant ?",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "As-tu reformulé à la fois la situation et l'émotion ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as montré une vraie compréhension, pas seulement une attention polie.",
        },
      ],
      videos: [
        {
          label: "5 Ways to Listen Better [TED]",
          url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
        },
      ],
    },
    {
      id: 4,
      title: "Ne règle pas trop vite",
      description: "Reste avec leur récit avant de donner des conseils.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Reformule une fois.",
            "Pose une question ouverte.",
            "N'interromps pas.",
            "Ne ramène pas la conversation à ta propre histoire.",
            "Ne donne pas de conseils sauf si on te le demande.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les conseils peuvent être utiles, mais trop tôt ils paraissent expéditifs.\nParfois les gens ont besoin de compréhension avant des solutions.",
        },
        {
          type: "callout",
          title: "Vérifie tes limites",
          variant: "check",
          text: "Tu peux écouter en profondeur sans te charger de tout régler.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Un collègue se défoule.\nTu reformules, poses une question et résumes le point principal.\nIl se sent soutenu, pas corrigé.",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Les gens te confient leurs vraies pensées.",
        },
      ],
      videos: [
        {
          label: "The Art of Listening",
          url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
        },
      ],
    },
  ],
};
