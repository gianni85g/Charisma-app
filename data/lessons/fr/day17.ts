import { Lesson } from "../types";

/*
  French translation of day17. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day17: Lesson = {
  id: 17,
  day: 17,
  title: "Raconte des histoires courtes et claires",
  description:
    "Utilise de courtes histoires pour rendre ton point plus facile à retenir.",
  estimatedDurationMinutes: 15,

  skillName: "Récit court",
  identityFrame:
    "Une personne qui explique ses idées à travers de courtes histoires claires.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un dont les histoires sont claires et utiles.\nTu n'essaies pas d'impressionner.\nTu commences vite.\nTu gardes le point clair.\nTu termines par un résultat.\nC'est un récit clair.",

  reflectionPrompts: [
    "Quelle courte histoire a le mieux marché aujourd'hui ?",
    "Ai-je gardé le point clair ?",
    "Suis-je resté sous les 60 secondes ?",
    "Demain je me concentrerai sur : l'accroche, la difficulté, la solution ou le résultat.",
  ],

  videos: [
    {
      label: "Business Storytelling Made Easy [TED]",
      url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
    },
    {
      label: "The Simplest Storytelling Technique to Hook Your Audience",
      url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
    },
    {
      label: "How to Tell a Story When Public Speaking",
      url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
    },
    {
      label: "Improving Storytelling Skills",
      url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Les faits informent. Les histoires restent.\nLe jour 16 tu as structuré un point clair. Aujourd'hui tu structures une courte histoire.\nUne bonne histoire n'a pas besoin d'être longue. Elle a besoin d'un chemin clair et d'un point clair.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Beaucoup d'histoires perdent les gens parce qu'elles s'égarent.\nTrop de contexte, trop de détails secondaires, pas de fin claire. Les gens arrêtent d'écouter avant que l'histoire aboutisse.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une structure courte crée de l'impact.\nSituation. Difficulté. Solution. Réussite.\nQuatre parties simples rendent une histoire claire et facile à retenir.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Utilise 4 parties simples",
      description: "Raconte une histoire en quatre temps courts.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une petite histoire de ta semaine.",
            "Situation : dis ce qui se passait.",
            "Difficulté : dis ce qui a mal tourné.",
            "Solution : dis ce que tu as fait.",
            "Réussite : dis ce qui a changé.",
            "Garde-la sous les 60 secondes.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Chaque partie a un rôle.\nQuand l'ordre est clair, les gens comprennent le point plus vite.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Situation : La semaine dernière j'avais une présentation.\nDifficulté : Je me sentais nerveux et pas préparé.\nSolution : J'ai répété les points clés la veille.\nRéussite : Ça s'est bien mieux passé que prévu.\nQuatre parties courtes rendent l'histoire facile à suivre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu pu la raconter en moins de 60 secondes ?\nLe point est-il passé clairement ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une histoire complète en moins d'une minute.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Business Storytelling Made Easy [TED]",
          url: "https://www.youtube.com/watch?v=WKIZ0bicfFw",
        },
      ],
    },
    {
      id: 2,
      title: "Commence là où ça devient intéressant",
      description: "Ouvre avec la partie qui donne envie d'entendre la suite.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis le moment le plus intéressant de ton histoire.",
            "Commence là.",
            "Fais une pause un instant.",
            "Explique seulement le contexte nécessaire.",
            "Enchaîne sur la difficulté ou le tournant.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La première phrase capte l'attention.\nSi tu commences trop en amont, les gens perdent l'intérêt avant que l'histoire commence.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Départ plat : La semaine dernière j'hésitais à y aller...\nDépart intrigant : J'ai failli annuler à la dernière minute.\nPuis continue : Mais ça s'est avéré être la meilleure décision de ma semaine.\nCommence par le moment intéressant, puis explique.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ta première phrase a-t-elle donné envie à l'auditeur d'entendre la suite ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ta première phrase a mérité la deuxième.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Simplest Storytelling Technique to Hook Your Audience",
          url: "https://www.youtube.com/watch?v=ipdNP8vXXBM",
        },
      ],
    },
    {
      id: 3,
      title: "Utilise un seul résultat clair",
      description: "Termine par un chiffre ou un changement clair.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis un résultat utile de ton histoire.",
            "Mets-le dans la ligne de réussite.",
            "Utilise un chiffre ou un changement clair.",
            "N'ajoute pas de détails en plus.",
            "Termine quand le point est clair.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un résultat rend l'histoire complète.\nUn chiffre, un changement ou une leçon suffit. Plus de résultats l'affaiblissent.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Sans résultat clair : Ça s'est mieux passé qu'avant.\nAvec un résultat clair : J'ai terminé 30 % plus vite qu'avant.\nAutre option : On a réduit le processus de 5 étapes à 3.\nUn résultat clair rend l'histoire plus crédible.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le résultat a-t-il rendu l'histoire plus complète et plus crédible ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un chiffre l'a rendue crédible.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Tell a Story When Public Speaking",
          url: "https://www.youtube.com/watch?v=_wt9dWtDywg",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise « mais » et « donc »",
      description: "Crée du mouvement au lieu de lister des événements.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Trouve le moment où le problème commence.",
            "Utilise « mais » pour introduire le problème.",
            "Trouve le moment où tu réagis.",
            "Utilise « donc » pour montrer ce que tu as fait ensuite.",
            "Garde l'histoire courte.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une histoire devient ennuyeuse quand elle se transforme en liste d'événements.\n« Mais » crée de la tension. « Donc » montre la réponse. Ensemble, ils font avancer l'histoire.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Plat : J'ai commencé le projet, et puis j'ai eu des problèmes, et puis je les ai réglés.\nAvec du mouvement : J'ai commencé le projet, mais j'ai rencontré des problèmes, donc j'ai simplifié l'approche.\n« Mais » ajoute de la tension. « Donc » montre ce que tu as fait ensuite.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "« Mais » et « donc » ont-ils rendu l'histoire plus facile à suivre ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "« Mais » et « donc » l'ont fait avancer.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Improving Storytelling Skills",
          url: "https://www.youtube.com/watch?v=hNuAv-42jzY",
        },
      ],
    },
  ],
};
