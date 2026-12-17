import { Lesson } from "../types";

/*
  French translation of day10. Faithful 1:1 of the English source (same
  structure, 5 steps; only step 1 has a per-step video, matching EN). Flashcards,
  quiz, and habits live in data/flashcards/fr, data/quizzes/fr, data/habits/fr.
  Video labels stay in English (real YouTube titles).
*/
export const day10: Lesson = {
  id: 10,
  day: 10,
  title: "Termine le module 1 : Présence",
  description:
    "Fais le point sur tes progrès et construis un rituel de reset simple.",
  estimatedDurationMinutes: 15,

  skillName: "Rituel de présence",
  identityFrame:
    "Une personne qui peut revenir à une présence calme volontairement.",

  content: "",

  identityShift:
    "Tu ne te contentes plus de t'entraîner à la présence.\nTu peux y revenir volontairement.\nTu sais ce qui t'aide.\nTu utilises un rituel simple.\nTa présence devient fiable.",

  reflectionPrompts: [
    "Quelle compétence te paraît la plus naturelle maintenant ?",
    "Laquelle te paraît encore irrégulière ?",
    "Quelle compétence vais-je continuer à renforcer ensuite ?",
    "Mon rituel a-t-il changé ce que je ressentais avant de parler ?",
  ],

  videos: [
    {
      label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
      url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Tu as construit les fondations de la présence.\nTu as entraîné la respiration calme, la posture, l'immobilité, la voix, l'écoute et le miroir.\nAujourd'hui tu réunis tout ça en un rituel simple pour de vraies conversations.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Les compétences s'estompent quand tu ne les répètes pas.\nTu sais peut-être ce qui t'aide à te sentir calme, mais tu oublies de l'utiliser sur le moment.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Faire le point montre ce qui fonctionne. Un rituel t'aide à le répéter.\nUn seul objectif clair t'aide à continuer à progresser. Aujourd'hui, tu ancres ta présence.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Fais le point sur tes compétences de présence",
      description:
        "Vois ce qui est solide et ce qui a besoin de plus d'entraînement.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Note-toi de 1 à 5, maintenant",
          items: [
            "Respiration calme et présence",
            "Visage chaleureux et contact visuel",
            "Posture calme",
            "Immobilité et mouvement maîtrisé",
            "Calme sous pression",
            "Voix calme et claire",
            "Usage de l'espace",
            "Écoute profonde",
            "Miroir naturel",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Faire le point montre tes vrais progrès.\nCertaines compétences paraissent plus solides maintenant, d'autres restent inégales. C'est normal. Choisis une compétence solide et une à améliorer.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Quelle compétence est la plus solide ? Laquelle a besoin de plus d'entraînement ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Maintenant tu sais où tu en es.",
        },
      ],
      videos: [
        {
          label: "Your Body Language May Shape Who You Are | Amy Cuddy | TED",
          url: "https://www.youtube.com/watch?v=Ks-_Mh1QhMc",
        },
      ],
    },
    {
      id: 2,
      title: "Construis ton rituel de 15 secondes",
      description: "Crée une façon simple de revenir à une présence calme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Souffle : prends une inspiration lente et une expiration lente.",
            "Relâche : baisse les épaules et détends la mâchoire.",
            "Focus : choisis un mot : Stable, Chaleureux ou Clair.",
            "Visualise : imagine ta première phrase.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un rituel te donne une façon répétable de revenir à la présence.\nTu n'as pas besoin de te rappeler toutes les compétences à la fois. Une courte séquence apaise ton corps et ton esprit.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Avant une conversation, tu respires, détends tes épaules, penses Clair et imagines ta première phrase.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Peux-tu faire ton rituel en environ 15 secondes ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as maintenant une façon simple de revenir au calme quand tu en as besoin.",
        },
      ],
    },
    {
      id: 3,
      title: "Utilise ton rituel dans de vrais moments",
      description: "Entraîne le rituel avant différents niveaux de pression.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Pression faible : utilise-le avant une interaction simple.",
            "Pression moyenne : utilise-le avant une conversation normale.",
            "Pression forte : utilise-le avant un moment stressant.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une compétence devient fiable quand tu l'utilises dans de vraies situations.\nCommence facile, puis monte en difficulté. Ton corps apprend qu'une présence calme est disponible partout.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Faible : avant de commander un café.\nMoyenne : avant un appel téléphonique.\nForte : avant une réunion ou une conversation difficile.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Le rituel t'a-t-il aidé à te sentir ne serait-ce qu'un peu plus stable ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Ta présence devient plus fiable quand tu l'utilises dans de vrais moments.",
        },
      ],
    },
    {
      id: 4,
      title: "Fais un reset après l'échange",
      description: "Relâche la tension après les interactions.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais une pause de 10 secondes.",
            "Prends une expiration lente.",
            "Détends tes épaules.",
            "Dis en silence : Terminé.",
            "Passe au moment suivant.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une interaction tendue peut rester dans ton corps après sa fin.\nUn court reset ferme la boucle, pour que tu ne transportes pas la tension dans le moment suivant.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Après un moment tendu, tu fais une pause, expires et dis : Terminé.\nPuis tu passes à autre chose sans transporter la tension.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "Le reset t'a-t-il aidé à relâcher la tension restante ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Tu as laissé partir la tension au lieu de la transporter.",
        },
      ],
    },
    {
      id: 5,
      title: "Choisis ta compétence à travailler",
      description:
        "Choisis une compétence de présence à continuer de renforcer.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis ta compétence la moins bien notée.",
            "Écris un plan simple du type si-alors.",
            "Exemple : Si je me sens pressé, alors je ralentis mon expiration.",
            "Exemple : Si je commence à parler, alors je vérifie ma posture.",
            "Utilise ce plan demain.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Essayer de tout améliorer à la fois crée une surcharge.\nUne seule compétence à travailler donne à ton cerveau une cible claire. Un petit focus crée des progrès réguliers.",
        },
        {
          type: "callout",
          title: "Vérifie",
          variant: "check",
          text: "As-tu un objectif clair pour demain ?",
        },
        {
          type: "callout",
          title: "Petite victoire",
          variant: "win",
          text: "Un focus, un plan. Prêt pour demain.",
        },
      ],
    },
  ],
};
