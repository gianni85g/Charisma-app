import { Lesson } from "../types";

/*
  French translation of day11. Faithful 1:1 of the English source (same
  structure, 5 steps; step 5 has no per-step video, matching EN). Flashcards,
  quiz, and habits live in data/flashcards/fr, data/quizzes/fr, data/habits/fr.
  Video labels stay in English (real YouTube titles).
*/
export const day11: Lesson = {
  id: 11,
  day: 11,
  title: "Variété vocale",
  description:
    "Utilise de petits changements de voix pour sonner plus clair et plus captivant.",
  estimatedDurationMinutes: 15,

  skillName: "Voix expressive",
  identityFrame: "Une personne dont la voix sonne claire, vivante et calme.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un dont la voix a de la vie.\nTu n'essaies pas de paraître dramatique.\nTu utilises de petits changements avec maîtrise.\nTa voix sonne plus claire, plus chaleureuse et plus captivante.",

  reflectionPrompts: [
    "Quelle partie de ma voix a paru la plus vivante aujourd'hui ?",
    "À quel moment ma voix a-t-elle sonné plate ?",
    "Quel changement de voix a paru le plus naturel ?",
    "Demain je me concentrerai sur : le volume, le ton, le rythme ou l'accentuation.",
  ],

  videos: [
    {
      label: "How to Speak so that People Want to Listen [TED]",
      url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
    },
    {
      label: "Eliminating a Monotone Voice",
      url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
    },
    {
      label: "Know the Difference: Staccato vs. Legato",
      url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
    },
    {
      label: "How to Add Tone to Your Voice",
      url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Tu as construit une présence calme. Maintenant tu commences le module Expression.\nAujourd'hui tu entraînes ta voix pour que les gens entendent plus d'énergie, de clarté et de sens.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Une voix plate peut faire paraître faibles des idées fortes.\nLes gens n'entendent pas seulement tes mots. Ils entendent aussi ton énergie.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une voix forte n'est ni bruyante ni dramatique. Elle change à dessein.\nDe petits changements de volume, de ton, de rythme et d'accentuation rendent ta voix plus vivante.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Baisse un peu ta voix",
      description:
        "Utilise une légère baisse de volume pour faire ressortir un point.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une phrase clé.",
            "Dis-la à ton volume normal.",
            "Maintenant dis-la un peu plus doucement.",
            "Garde tes mots clairs.",
            "Fais une pause après la phrase.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La plupart des gens parlent plus fort quand quelque chose compte. Parfois l'inverse marche mieux.\nUne légère baisse de volume fait écouter les gens plus attentivement. Ne deviens pas silencieux, juste un peu plus doux.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Normal : C'est la partie qui compte.\nPlus doux : C'est la partie qui compte.\nLa version plus douce peut rendre le point plus percutant.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La version plus douce a-t-elle paru plus percutante sans devenir faible ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Plus doux a marché. L'attention a augmenté.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Speak so that People Want to Listen [TED]",
          url: "https://www.youtube.com/watch?v=eIho2S0ZahI",
        },
      ],
    },
    {
      id: 2,
      title: "Change de ton sur les mots clés",
      description:
        "Utilise de petits changements de ton pour que ta voix ne sonne pas plate.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une phrase.",
            "Choisis un mot important.",
            "Change un peu ton ton sur ce mot.",
            "Reviens à ta voix normale ensuite.",
            "Répète avec 2 nouvelles phrases.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Si ta voix ne change pas, même de bons mots sonnent plats.\nUne petite montée ou baisse de ton indique aux gens ce qui compte.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Phrase : Je veux vraiment que ça marche.\nEssaie de changer le ton sur vraiment.\nPuis essaie de changer le ton sur marche.\nRemarque comme le sens change.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La phrase a-t-elle sonné plus naturelle et moins plate ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un petit changement de ton, plus d'expression.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Eliminating a Monotone Voice",
          url: "https://www.youtube.com/watch?v=oXeve-wD4sA",
        },
      ],
    },
    {
      id: 3,
      title: "Utilise un rythme court et fluide",
      description:
        "Rythme court pour les points clés, rythme fluide pour les explications.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Dis un point clé en battements courts.",
            "Fais une petite pause entre les mots.",
            "Puis dis une explication de façon plus fluide.",
            "Laisse les mots se relier naturellement.",
            "Dis les deux l'un après l'autre.",
            "Remarque comme chaque rythme change le ressenti.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Le rythme change la façon dont les gens entendent ton message.\nUn rythme court rend un point clé fort. Un rythme fluide rend une explication plus facile à suivre.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Rythme court pour les points clés :\nTrois choses comptent : la clarté. La vitesse. Le focus.\n\nRythme fluide pour l'explication :\nHier j'ai essayé quelque chose de différent, et ça a mieux marché que prévu.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le rythme court a-t-il rendu le point plus fort ?\nLe rythme fluide a-t-il rendu l'explication plus facile à suivre ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Deux rythmes, deux effets différents.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Know the Difference: Staccato vs. Legato",
          url: "https://www.youtube.com/watch?v=dPjikQC4wvo",
        },
      ],
    },
    {
      id: 4,
      title: "Accentue un mot",
      description: "Fais ressortir clairement un mot important.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une phrase courte.",
            "Choisis le mot le plus important.",
            "Fais une petite pause avant ce mot.",
            "Dis ce mot avec un peu plus d'énergie.",
            "Termine le reste de la phrase normalement.",
            "Répète avec 2 nouvelles phrases.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Si tous les mots sonnent pareil, l'auditeur ne sait pas ce qui compte le plus.\nUn mot accentué rend ton message plus clair.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Phrase : C'était un moment vraiment important pour moi.\nAccentue important.\n\nAutre exemple :\nCette idée a fait une énorme différence.\nAccentue énorme ou différence.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le mot accentué a-t-il rendu le message plus clair ?\nLe reste de la phrase est-il resté calme et naturel ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Un mot accentué leur a dit ce qui comptait.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Add Tone to Your Voice",
          url: "https://www.youtube.com/watch?v=OIpb3FSWXK0",
        },
      ],
    },
    {
      id: 5,
      title: "Utilise-le quand tu parles aujourd'hui",
      description: "Utilise la variété vocale dans de vraies conversations.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Dans 3 conversations aujourd'hui, choisis-en un",
          items: [
            "Baisse un peu ta voix sur un point important.",
            "Change de ton sur un mot clé.",
            "Utilise un rythme court pour un point clair.",
            "Accentue un mot important.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Reste naturel. Tu n'as pas besoin de jouer un rôle.\nDe petites répétitions réelles entraînent ta voix plus vite que de grandes séances d'exercice.",
        },
        {
          type: "callout",
          title: "Si ça paraît bizarre",
          text: "Vas-y plus petit.\nL'expression doit paraître naturelle, pas dramatique.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Quel changement de voix a paru le plus naturel aujourd'hui ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ta voix a pris vie dans une vraie conversation.",
          variant: "win",
        },
      ],
    },
  ],
};
