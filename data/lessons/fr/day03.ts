import { Lesson } from "../types";

/*
  French translation of day03. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day03: Lesson = {
  id: 3,
  day: 3,
  title: "Posture calme",
  description: "Utilise ta posture pour te sentir calme et paraître stable.",
  estimatedDurationMinutes: 15,

  skillName: "Posture calme",
  identityFrame:
    "Une personne qui se tient debout, s'assoit et se déplace avec calme.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui porte le calme dans le corps.\nTu restes stable sous pression.\nTu occupes l'espace avec calme.\nLes gens le ressentent.",

  reflectionPrompts: [
    "À quel moment une posture ouverte a-t-elle changé ce que je ressentais aujourd'hui ?",
    "À quel moment ai-je remarqué une posture fermée aujourd'hui ?",
    "Demain je me concentrerai sur : le menton à l'horizontale, les mains visibles ou un premier pas lent.",
  ],

  videos: [
    {
      label: "5 Ways to Look More Confident",
      url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
    },
    {
      label: "8 Power Poses: Body Language and Confidence",
      url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
    },
    {
      label: "Be as Confident as a Superhero with this Pose",
      url: "https://www.youtube.com/watch?v=qWuvUifntAc",
    },
    {
      label: "Empowering with Body Language [TED]",
      url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Ton corps parle avant tes mots.\nLe jour 2 tu as entraîné le calme avec ton visage. Aujourd'hui tu l'entraînes avec ta posture.\nLa vraie assurance paraît détendue, ouverte et stable.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Quand ta posture se ferme, les gens lisent la tension dans ton corps.\nDes épaules tombantes et une tête baissée te font paraître peu sûr, même quand tu vas bien.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Une posture calme crée une présence calme.\nTu n'as pas besoin de paraître plus imposant. Tu as besoin de paraître stable.\nColonne droite. Poitrine ouverte. Épaules détendues. Respiration calme.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Tiens-toi droit et détendu",
      description: "Utilise ta posture pour paraître calme et stable.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Tiens-toi debout, les pieds écartés à la largeur des hanches.",
            "Répartis ton poids de façon égale.",
            "Grandis-toi doucement par le sommet de la tête.",
            "Ouvre ta poitrine sans forcer.",
            "Détends tes épaules.",
            "Garde ton menton à l'horizontale.",
            "Prends une respiration lente.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ta posture change ce que tu ressens et la façon dont les autres te perçoivent.\nNe force pas une pose de pouvoir. Droit, ouvert et détendu, ça suffit.",
        },
        {
          type: "callout",
          title: "Reset si tu es tendu",
          text: "Ancre tes pieds. Tiens-toi droit. Ouvre ta poitrine. Détends tes épaules. Menton à l'horizontale. Respiration lente.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton corps se sent-il plus ouvert ou plus crispé ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Droit et détendu, ça paraît stable.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "5 Ways to Look More Confident",
          url: "https://www.youtube.com/watch?v=YgZMbTm3oxs",
        },
      ],
    },
    {
      id: 2,
      title: "Assieds-toi avec calme",
      description: "Assieds-toi avec calme et concentration.",
      content: "",
      structuredContent: [
        {
          type: "bullets",
          title: "Fais ceci maintenant : position de base",
          items: [
            "Pieds à plat",
            "Colonne droite",
            "Poitrine ouverte",
            "Épaules détendues",
            "Mains visibles",
          ],
        },
        {
          type: "bullets",
          title: "Mets-le en pratique en conversation",
          items: [
            "Penche-toi légèrement en avant en écoutant.",
            "Garde tes mains visibles.",
            "Tiens-toi droit en parlant.",
            "Utilise des gestes de mains ouverts.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Ta façon de t'asseoir influence à quel point tu parais présent.\nUne assise calme te fait paraître plus ouvert et prêt à écouter.",
        },
        {
          type: "callout",
          title: "Reset rapide",
          text: "Ancre tes pieds. Tiens-toi droit. Ouvre ta poitrine. Détends tes épaules.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Parais-tu ouvert ou fermé quand tu es assis ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu parais plus calme et plus prêt.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "8 Power Poses: Body Language and Confidence",
          url: "https://www.youtube.com/watch?v=1ezWaJ6z7pU",
        },
      ],
    },
    {
      id: 3,
      title: "Entre avec calme",
      description: "Déplace-toi de façon stable.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Fais une pause avant d'entrer.",
            "Prends une respiration lente.",
            "Garde ton menton à l'horizontale.",
            "Détends tes épaules.",
            "Entre un peu plus lentement que d'habitude.",
            "Établis un bref contact visuel.",
          ],
        },
        {
          type: "bullets",
          title: "Repères pour marcher",
          items: [
            "Regard devant",
            "Épaules détendues",
            "Colonne droite",
            "Balancement naturel des bras",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les personnes calmes ne se précipitent pas.\nLa façon dont tu entres dans une pièce façonne la première impression que les gens ont de toi.",
        },
        {
          type: "callout",
          title: "Reset privé",
          text: "Avant un moment important, tiens-toi droit 30 à 60 secondes et respire lentement. Puis entre.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Es-tu entré dans la pièce avec calme ou en te précipitant ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une entrée calme, une première impression calme.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Be as Confident as a Superhero with this Pose",
          url: "https://www.youtube.com/watch?v=qWuvUifntAc",
        },
      ],
    },
    {
      id: 4,
      title: "Entraîne la posture calme",
      description: "Utilise des resets de posture pendant la journée.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant : tes 3 moments",
          items: [
            "Avant une réunion",
            "Pendant une conversation",
            "En entrant dans une pièce",
          ],
        },
        {
          type: "callout",
          title: "Reset de 10 secondes",
          text: "Ancre tes pieds. Tiens-toi droit. Ouvre ta poitrine. Détends tes épaules. Menton à l'horizontale. Respiration lente.",
          variant: "insight",
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un reset de 10 secondes dans de vrais moments transforme la posture en habitude.\nLes petites répétitions valent mieux qu'une longue pratique.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Quel reset a été le plus facile aujourd'hui ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Trois resets par jour transforment la posture en habitude.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Empowering with Body Language [TED]",
          url: "https://www.youtube.com/watch?v=TdU2l0i2Wh0",
        },
      ],
    },
  ],
};
