import { Lesson } from "../types";

/*
  French translation of day15. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day15: Lesson = {
  id: 15,
  day: 15,
  title: "Partage honnêtement, reste équilibré",
  description: "Partage de petites vérités de façon calme et naturelle.",
  estimatedDurationMinutes: 15,

  skillName: "Connexion honnête",
  identityFrame: "Une personne qui paraît vraie, calme et facile à approcher.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui paraît vrai et accessible.\nTu n'essaies pas d'être dramatique.\nTu partages honnêtement.\nTu sais jusqu'où partager.\nTu construis la confiance sans trop en dire.",

  reflectionPrompts: [
    "Quelle petite vérité ai-je partagée aujourd'hui ?",
    "A-t-elle créé plus de confiance ou plus de tension ?",
    "L'ai-je gardée brève et équilibrée ?",
    "Demain je me concentrerai sur : l'honnêteté, le niveau de partage ou rester bref.",
  ],

  videos: [
    {
      label: "The Science behind Dramatically Better Conversations [TEDx]",
      url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
    },
    {
      label: "Vulnerable Communication",
      url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
    },
    {
      label: "Top 5 Ways to Show Professional Vulnerability",
      url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
    },
    {
      label: "Vulnerability, Not Oversharing",
      url: "https://www.youtube.com/watch?v=e257BL851Uw",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Le lien grandit quand les gens ressentent quelque chose de vrai chez toi.\nLe jour 14 tu as fait avancer la conversation. Aujourd'hui tu ajoutes une connexion honnête.\nUne petite vérité, dite calmement, te rend plus facile à approcher.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Essayer de paraître parfait crée de la distance. Partager trop, trop vite, paraît lourd.\nLa compétence, c'est l'équilibre.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une petite honnêteté construit la confiance.\nUne seule vérité simple suffit : ni lourde, ni dramatique, juste vraie.\nQuand elle convient au moment et à la relation, les gens se sentent plus en sécurité avec toi.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Utilise une honnêteté simple",
      description:
        "Dis une chose vraie, garde-la brève, puis continue naturellement.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une vérité simple sur toi.",
            "Dis-la calmement.",
            "Garde-la courte.",
            "Ne la rends pas lourde.",
            "Puis continue la conversation naturellement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Une petite honnêteté aide les gens à se sentir plus proches de toi.\nTu n'as pas besoin de révéler quelque chose de grand. Une phrase calme et vraie suffit souvent.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Trop lourd :\n« Je suis toujours dans tous mes états avant une présentation et ça gâche tout pour moi. »\n\nMieux :\n« Je suis un peu nerveux avant une présentation, mais ça se calme d'habitude une fois lancé. »\n\nLa deuxième version paraît honnête, mais reste facile à recevoir.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Était-ce honnête sans être trop lourd ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une petite vérité vous a rapprochés.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Science behind Dramatically Better Conversations [TEDx]",
          url: "https://www.youtube.com/watch?v=lg48Bi9DA54",
        },
      ],
    },
    {
      id: 2,
      title: "Adapte le niveau de partage",
      description:
        "Commence léger. Va plus loin seulement quand la confiance est là.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Avec quelqu'un de nouveau, partage quelque chose de léger.",
            "Avec un collègue, partage une petite émotion ou un effort.",
            "Avec un ami proche, tu peux partager quelque chose de plus personnel.",
            "Remarque si l'autre personne semble à l'aise.",
            "Garde-le adapté au niveau de confiance.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La confiance se construit par étapes.\nQuand ton partage correspond à la relation, l'honnêteté paraît sûre au lieu de trop intense.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Trop profond, trop vite :\n« Je suis vraiment débordé par tout dans ma vie en ce moment. »\n\nMieux dans un cadre plus léger :\n« La semaine a été chargée. J'essaie de mieux gérer. »\n\nLa deuxième version convient mieux à une confiance naissante.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton partage correspondait-il au niveau de confiance ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Vrai, mais pas trop.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerable Communication",
          url: "https://www.youtube.com/watch?v=c4CvGm44HvA",
        },
      ],
    },
    {
      id: 3,
      title: "Partage le défi et ta réponse",
      description: "Dis ce qui s'est passé et ce que tu as fait ensuite.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Nomme l'émotion ou le défi.",
            "Donne un bref contexte.",
            "Dis ce que tu as fait ensuite.",
            "Termine par le résultat ou ce que tu as appris.",
            "Garde-le court.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Si tu ne partages que le problème, ça peut paraître lourd.\nQuand tu partages aussi ce que tu as fait, ton histoire paraît ancrée et stable.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Seulement le problème :\n« J'étais vraiment stressé par mes examens la semaine dernière. »\n\nPlus ancré :\n« J'étais assez stressé par mes examens la semaine dernière, alors j'ai fait un plan de révision simple et je m'y suis tenu. Ça m'a aidé à me sentir plus maître de la situation. »\n\nLa deuxième version paraît honnête et stable.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Est-ce que ça a sonné ancré plutôt que comme une plainte ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ton histoire a sonné honnête et stable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Top 5 Ways to Show Professional Vulnerability",
          url: "https://www.youtube.com/watch?v=TM0wG32hTJs",
        },
      ],
    },
    {
      id: 4,
      title: "Fais une pause avant de partager",
      description:
        "Vérifie ta raison avant de dire quelque chose de personnel.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Avant de partager, demande-toi : pourquoi est-ce que je dis ça ?",
            "Si ça sert le lien, continue.",
            "Si c'est seulement pour te décharger, garde-le pour un meilleur moment.",
            "Garde-le bref et approprié.",
            "Pose une question en retour après avoir partagé.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Toutes les pensées n'ont pas besoin d'être partagées sur le moment.\nUne courte pause t'aide à choisir une honnêteté qui crée du lien, pas de la pression.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Première envie :\n« Je suis vraiment débordé par tout ces derniers temps... »\n\nFais une pause et vérifie pourquoi.\nSi c'est seulement pour te décharger, garde-le pour la bonne personne ou le bon moment.\nSi ça sert le lien, dis :\n« La semaine a été chargée. J'essaie de mieux gérer. »",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La pause t'a-t-elle aidé à rester clair et équilibré ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as partagé à dessein, pas sous la pression.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Vulnerability, Not Oversharing",
          url: "https://www.youtube.com/watch?v=e257BL851Uw",
        },
      ],
    },
  ],
};
