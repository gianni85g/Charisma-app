import { Lesson } from "../types";

/*
  French translation of day16. Faithful 1:1 of the English source (same
  structure, same block/step counts). Flashcards, quiz, and habits live in
  data/flashcards/fr, data/quizzes/fr, data/habits/fr. Video labels stay in
  English (real YouTube titles).
*/
export const day16: Lesson = {
  id: 16,
  day: 16,
  title: "Va droit au but",
  description: "Rends ton message plus facile à suivre.",
  estimatedDurationMinutes: 15,

  skillName: "Structure claire",
  identityFrame:
    "Une personne qui parle clairement et aide les gens à comprendre vite.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui parle avec une direction claire.\nTu n'essaies pas de paraître formel.\nTu connais le point.\nTu le dis simplement.\nTu aides les gens à suivre vite.\nC'est une communication claire.",

  reflectionPrompts: [
    "Où une structure claire a-t-elle rendu mon message plus facile à comprendre ?",
    "À quel moment ai-je encore divagué ?",
    "Quelle partie a été la plus difficile : le contexte, le problème ou la recommandation ?",
    "Demain je me concentrerai sur : le contexte, le problème ou l'étape suivante.",
  ],

  videos: [
    {
      label: "How to Use SCR Communication Framework",
      url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
    },
    {
      label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
      url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
    },
    {
      label: "How to Write Email with Military Precision",
      url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
    },
    {
      label: "Concise Communication",
      url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "La clarté attire.\nQuand tu parles clairement, les gens se détendent parce qu'ils n'ont pas à faire d'effort pour te comprendre.\nAujourd'hui tu vas au but plus vite et de façon plus facile à suivre.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "Beaucoup de gens perdent de l'impact avant d'arriver au but.\nTrop de contexte cache le message, et des points cachés font paraître l'assurance plus faible.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Tu n'as pas besoin de plus de mots. Tu as besoin d'un ordre plus clair.\nContexte. Problème. Recommandation.\nC'est suffisant pour la plupart des messages.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Utilise la formule CPR",
      description:
        "Dis ton message en trois lignes : Contexte, Problème, Recommandation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Contexte : dis ce qui se passe, en une ligne.",
            "Problème : nomme le souci, en une ligne.",
            "Recommandation : dis ce qui devrait se passer ensuite, en une ligne.",
            "Arrête-toi quand le message est clair.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La clarté vient de l'ordre.\nQuand les gens entendent le contexte, le souci et l'étape suivante dans cet ordre, ils te comprennent plus vite.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Avant :\n« Alors on a eu quelques retards récemment et je ne suis pas sûr mais peut-être qu'on doit ajuster notre façon de communiquer... »\n\nAprès :\n« Contexte : On a eu des retards cette semaine.\nProblème : La communication entre les équipes est lente.\nRecommandation : Ajoutons un court point quotidien. »\n\nMême idée. Structure claire. Impact plus rapide.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton point est-il passé plus vite avec la structure en trois lignes ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Trois lignes ont fait le travail.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Use SCR Communication Framework",
          url: "https://www.youtube.com/watch?v=TBGF33plj8Q",
        },
      ],
    },
    {
      id: 2,
      title: "Élimine le superflu",
      description:
        "Enlève les mots en trop pour que le point soit plus facile à entendre.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Remarque quand tu commences à trop expliquer.",
            "Demande-toi : quel est le vrai point ?",
            "Dis-le en une ou deux lignes.",
            "Enlève les mots de remplissage.",
            "Arrête-toi quand le message est clair.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les mots en trop cachent ton vrai point.\nQuand tu enlèves ce dont l'auditeur n'a pas besoin, le message paraît plus net et plus facile à répondre.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Avant :\n« Je me disais qu'on pourrait peut-être un peu changer notre façon de gérer ça parce que c'est un peu lent ces derniers temps... »\n\nAprès :\n« On avance plus lentement que prévu.\nSimplifions le processus pour l'accélérer. »\n\nEnlève les mots en trop. Garde seulement ce qui compte.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu enlevé les mots qui n'aidaient pas le message ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Moins de mots, un point plus net.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The 3-2-1 Speaking Trick that Forces You to Stop Rambling",
          url: "https://www.youtube.com/watch?v=5m-C5mwpmxU",
        },
      ],
    },
    {
      id: 3,
      title: "Mets l'essentiel en tête des messages écrits",
      description: "Mets le point principal en haut.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écris le contexte en une ligne.",
            "Écris le problème en une ligne.",
            "Écris la recommandation ou l'étape suivante en une ligne.",
            "Ajoute des détails seulement après le point principal.",
            "Enlève tout ce qui est inutile.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens parcourent les messages rapidement.\nSi le point est caché à la fin, il peut passer inaperçu. Mets-le en premier, puis ajoute des détails.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "Avant :\n« Salut, juste un petit mot au sujet du rapport. J'ai revu les choses et j'ai remarqué qu'il nous manque encore des données... »\n\nAprès :\n« Contexte : Le rapport est à rendre demain.\nProblème : Il manque les données finales.\nRecommandation : Merci de les envoyer avant 15 h pour qu'on puisse le finaliser. »\n\nMets le message clé en premier. Les détails peuvent venir après.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Ton message était-il facile à parcourir ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Le point était en haut, à sa place.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Write Email with Military Precision",
          url: "https://www.youtube.com/watch?v=LBNF6l2n3YM",
        },
      ],
    },
    {
      id: 4,
      title: "Utilise CPR en direct",
      description:
        "Utilise la structure en trois lignes dans une vraie conversation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Choisis un moment pour parler clairement aujourd'hui.",
            "Dis le contexte en une ligne.",
            "Dis le problème en une ligne.",
            "Dis l'étape suivante en une ligne.",
            "Puis fais une pause et laisse l'autre personne répondre.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La clarté compte le plus quand les gens doivent répondre vite.\nUne structure simple aide les autres à voir la situation, le souci et l'étape suivante.",
        },
        {
          type: "callout",
          title: "Exemple",
          variant: "insight",
          text: "En conversation :\n« Contexte : Le client a demandé des changements.\nProblème : On n'a pas le temps dans le plan actuel.\nRecommandation : Repoussons le délai d'un jour. »\n\nCourt. Clair. Facile à répondre.",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "Les gens t'ont-ils compris plus vite ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Une structure claire, en direct et sous pression.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Concise Communication",
          url: "https://www.youtube.com/watch?v=9DLWN97VcZ4",
        },
      ],
    },
  ],
};
