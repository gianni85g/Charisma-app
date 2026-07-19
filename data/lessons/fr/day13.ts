import { Lesson } from "../types";

/*
  French translation of day13. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day13: Lesson = {
  id: 13,
  day: 13,
  title: "Utilise un langage corporel clair",
  description:
    "Utilise tes mains et ton visage pour rendre ton message plus facile à croire.",
  estimatedDurationMinutes: 15,

  skillName: "Langage corporel clair",
  identityFrame:
    "Une personne dont le langage corporel paraît calme, ouvert et clair.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un dont le corps soutient le message.\nTu n'essaies pas de jouer un rôle.\nTu bouges avec intention.\nTu utilises des signaux ouverts.\nTu parais clair, calme et digne de confiance.",

  reflectionPrompts: [
    "Quel geste a paru le plus naturel aujourd'hui ?",
    "À quel moment mes mains ont-elles paru désordonnées ?",
    "Quelle position de repos a paru la plus calme ?",
    "Demain je me concentrerai sur : la taille des gestes, les paumes ouvertes ou la position de repos.",
  ],

  videos: [
    {
      label: "Simple Rule for Using Hand Gestures",
      url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
    },
    {
      label: "Powerful Hand Gestures for Public Speaking",
      url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
    },
    {
      label: "Body Language & Public Speaking: Hand Gestures",
      url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
    },
    {
      label: "7 Powerful Hand Gestures You Should Be Using",
      url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Ton corps peut rendre ton message plus facile à comprendre.\nLe jour 12 tu as entraîné une parole claire. Aujourd'hui tes mains, ton visage et ta posture soutiennent tes mots.\nUn bon langage corporel ne joue pas la comédie.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Des gestes désordonnés créent du bruit visuel.\nDes mains cachées réduisent la confiance, trop de mouvement distrait, et quand ton corps ne correspond pas à ton message, les gens y font moins confiance.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Des gestes maîtrisés créent de la clarté.\nUn visage calme, des mains ouvertes et des gestes intentionnels rendent la communication plus facile à croire.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Reste dans la zone des gestes",
      description: "Garde tes gestes centrés et maîtrisés.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Imagine une zone qui va de la taille à la poitrine.",
            "Garde tes gestes à l'intérieur.",
            "Évite les gestes au-dessus des épaules.",
            "Fais un geste pour un point.",
            "Ramène tes mains au repos après le point.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Des gestes larges ou désordonnés détournent l'attention de tes mots.\nUne zone de gestes claire garde ton mouvement maîtrisé et facile à suivre.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Trop large :\n« C'est une GRANDE idée » avec les bras larges et hauts.\n\nMaîtrisé :\n« C'est une grande idée » avec les mains qui bougent légèrement au niveau de la poitrine.\n\nDes gestes plus petits gardent le focus sur tes mots.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Tes mouvements ont-ils paru plus maîtrisés et moins distrayants ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Moins de mouvement, moins de distraction.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Simple Rule for Using Hand Gestures",
          url: "https://www.youtube.com/watch?v=TTCxDsByxZk",
        },
      ],
    },
    {
      id: 2,
      title: "Utilise des paumes ouvertes",
      description: "Montre de l'ouverture et du calme.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Détends tes mains.",
            "Tourne tes paumes légèrement vers le haut ou vers l'extérieur.",
            "Évite de pointer brusquement.",
            "Utilise des paumes ouvertes quand tu proposes une idée.",
            "Ramène tes mains à une position de repos calme.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Des mains cachées ou un pointage sec font paraître un message fermé ou tendu.\nDes paumes ouvertes paraissent plus douces et aident tes mots à être plus faciles à croire.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Fermé :\n« Je pense que c'est la meilleure option » avec les bras croisés ou les mains cachées.\n\nOuvert :\n« Je pense que c'est la meilleure option » avec les paumes légèrement visibles et détendues.\n\nDes paumes ouvertes rendent les mêmes mots plus calmes et plus honnêtes.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Des paumes ouvertes ont-elles rendu ton message plus doux et plus digne de confiance ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Mains ouvertes, message ouvert.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Powerful Hand Gestures for Public Speaking",
          url: "https://www.youtube.com/watch?v=aX8xuXTK5p4",
        },
      ],
    },
    {
      id: 3,
      title: "Adapte le geste au point",
      description: "Fais un geste pour un sens.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Compte sur tes doigts pour les listes.",
            "Utilise un petit pincement pour un détail.",
            "Ouvre légèrement les deux mains pour une idée plus grande.",
            "Fais une pause après le geste.",
            "Ramène tes mains au neutre.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gestes sont utiles quand ils rendent ton idée plus facile à voir.\nQuand le geste correspond au point, les gens comprennent plus vite.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Dis :\n« Il y a trois priorités. »\nCompte-les sur tes doigts.\n\nDis :\n« C'est un petit détail. »\nFais un petit geste de pincement.\n\nDis :\n« C'est une idée plus grande. »\nOuvre légèrement les deux mains.\n\nLe geste aide les gens à voir ce que tu veux dire.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Le geste a-t-il rendu le point plus clair ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Ils ont pu voir ton idée, pas seulement l'entendre.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Body Language & Public Speaking: Hand Gestures",
          url: "https://www.youtube.com/watch?v=4ffl4T5FYcY",
        },
      ],
    },
    {
      id: 4,
      title: "Reviens à une position de repos calme",
      description: "Utilise l'immobilité entre les gestes.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis une position de repos confortable.",
            "Pose légèrement tes mains sur tes genoux, sur la table ou près de ton ventre.",
            "Fais un geste quand tu marques un point.",
            "Ramène tes mains au repos.",
            "Garde tes épaules détendues.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gestes sont plus forts quand il y a de l'immobilité entre eux.\nSi tes mains bougent sans cesse, chaque geste perd son sens.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Non maîtrisé :\nTes mains bougent sans cesse pendant que tu écoutes.\n\nMaîtrisé :\nTes mains reposent calmement pendant que tu écoutes.\nTu fais un geste quand tu parles.\nPuis tu reviens à l'immobilité.\n\nL'immobilité entre les gestes rend chaque mouvement plus intentionnel.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Revenir au repos a-t-il rendu tes gestes plus maîtrisés ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "L'immobilité a rendu chaque geste important.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Powerful Hand Gestures You Should Be Using",
          url: "https://www.youtube.com/watch?v=zn2iRG7bI2I",
        },
      ],
    },
  ],
};
