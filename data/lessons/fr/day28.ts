import { Lesson } from "../types";

/*
  French translation of day28. Faithful 1:1 of the English source (same
  structure, 4 steps; step 4 has no per-step video, matching EN). Flashcards,
  quiz, and habits live in data/flashcards/fr, data/quizzes/fr, data/habits/fr.
  Video labels stay in English (real YouTube titles).
*/
export const day28: Lesson = {
  id: 28,
  day: 28,
  title: "Le désaccord respectueux",
  description: "Exprime ton désaccord clairement sans abîmer la connexion.",
  estimatedDurationMinutes: 15,

  skillName: "Désaccord constructif",
  identityFrame:
    "Une personne qui reste calme, juste et claire pendant un désaccord.",

  content: "",

  identityShift:
    "Tu deviens quelqu'un qui reste calme pendant un désaccord.\nTu n'essaies pas de gagner par la force.\nTu trouves d'abord ce qui est valable.\nTu remets en question les idées avec justesse.\nTu fais avancer la conversation vers l'apprentissage.\nC'est le désaccord respectueux.",

  reflectionPrompts: [
    "Quel point valable ai-je reconnu en premier aujourd'hui ?",
    "L'autre personne a-t-elle paru moins sur la défensive ?",
    "Ai-je remis en question l'idée sans attaquer la personne ?",
    "Demain je me concentrerai sur : trouver le mérite, reformuler avec justesse ou tester les idées.",
  ],

  videos: [
    {
      label: "How to Argue Less and Communicate Better",
      url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
    },
    {
      label: "The Steel Man Technique: a Smarter Way to Argue",
      url: "https://www.youtube.com/shorts/Rbz83m4pguY",
    },
    {
      label: "How to Disagree Respectfully and Assertively",
      url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Commence ici",
      text: "Un désaccord n'a pas besoin de devenir une friction.\nLe jour 27 tu t'es entraîné à garder ta place calmement. Aujourd'hui tu exprimes ton désaccord sans abîmer la connexion.\nBien géré, un désaccord bâtit le respect.",
    },
    {
      type: "paragraph",
      title: "Le problème",
      text: "La plupart des désaccords deviennent défensifs trop vite.\nLes gens se sentent corrigés ou attaqués, et la conversation se transforme en lutte pour savoir qui a raison.",
    },
    {
      type: "paragraph",
      title: "L'idée clé",
      text: "Le désaccord respectueux commence par la justesse.\nReconnais ce qui a du sens. Reformule leur point de vue clairement. Puis ajoute ta préoccupation.\nLes gens qui se sentent d'abord compris sont plus ouverts à ton point de vue.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Trouve le mérite",
      description: "Nomme ce qui est valable avant d'exprimer ton désaccord.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Écoute pleinement.",
            "Demande-toi : qu'est-ce qui a du sens dans leur point de vue ?",
            "Nomme cette partie à voix haute.",
            "Fais une brève pause.",
            "Puis ajoute ta préoccupation calmement.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens se détendent quand ils se sentent compris.\nNommer d'abord ce qui est valable réduit la mise sur la défensive avant que tu partages ta préoccupation.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un collègue propose de sauter une étape pour aller plus vite.\n\nTu dis :\n« Je vois bien pourquoi ça ferait gagner du temps. »\n\nPuis tu ajoutes :\n« Ma préoccupation, c'est qu'on pourrait manquer quelque chose d'important. »\n\nIl se sent entendu avant ton désaccord.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu nommé une partie valable avant d'exprimer ton désaccord ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as réduit la mise sur la défensive avant de donner ton point de vue.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Argue Less and Communicate Better",
          url: "https://www.youtube.com/watch?v=kO9HEQJ1Cx0",
        },
      ],
    },
    {
      id: 2,
      title: "Reformule leur point de vue avec justesse",
      description: "Montre que tu comprends avant d'ajouter ta préoccupation.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Résume leur point de vue avec justesse.",
            "Demande : est-ce que j'ai bien compris ?",
            "Nomme une partie avec laquelle tu es d'accord.",
            "Ajoute ta préoccupation en une phrase calme.",
            "Garde un ton posé.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "La justesse bâtit la confiance.\nQuand tu représentes leur point de vue avec exactitude, ton désaccord paraît réfléchi plutôt que réactif.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Un camarade veut simplifier le projet pour finir plus vite.\n\nTu dis :\n« Donc ton idée, c'est de couper une section pour qu'on finisse à temps. C'est bien ça ? »\n\nIl dit oui.\n\nTu ajoutes :\n« Je suis d'accord que le temps compte. Ma préoccupation, c'est qu'on pourrait laisser de côté quelque chose d'important. »\n\nMaintenant le désaccord paraît juste et clair.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu reformulé leur point de vue d'une manière qu'ils accepteraient ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as exprimé ton désaccord avec justesse au lieu de réagir trop vite.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "The Steel Man Technique: a Smarter Way to Argue",
          url: "https://www.youtube.com/shorts/Rbz83m4pguY",
        },
      ],
    },
    {
      id: 3,
      title: "Définis un petit test",
      description: "Passe des opinions à une expérience simple.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Nomme le désaccord clairement.",
            "Propose un test à faible risque.",
            "Choisis une seule chose à mesurer.",
            "Fixe un court délai.",
            "Mettez-vous d'accord sur ce que vous examinerez après.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Un petit test réduit la tension.\nAu lieu de vous disputer sur qui a raison, vous regardez ce qui se passe. Le désaccord devient une résolution de problème commune.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Toi et ton collègue n'êtes pas d'accord sur un nouveau processus.\n\nTu dis :\n« Essayons ta méthode pendant une semaine et mesurons le temps que ça prend. »\n\nMaintenant la conversation passe de l'opinion à la résolution de problème.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "La conversation est-elle passée de la dispute au test ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Tu as transformé le désaccord en une expérience commune.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "How to Disagree Respectfully and Assertively",
          url: "https://www.youtube.com/watch?v=odcJ1g82jUc",
        },
      ],
    },
    {
      id: 4,
      title: "Invite leur réponse",
      description: "Demande leur avis sur l'étape suivante.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fais ceci maintenant",
          items: [
            "Demande ce qu'ils ajusteraient.",
            "Écoute sans te défendre.",
            "Utilise une partie de leur avis si ça aide.",
            "Affinez le plan ensemble.",
            "Confirmez l'étape suivante commune.",
          ],
        },
        {
          type: "paragraph",
          title: "Pourquoi ça marche",
          text: "Les gens soutiennent davantage les plans quand ils aident à les façonner.\nLe but n'est pas de contrôler le résultat. C'est de trouver ensemble une meilleure étape suivante.",
        },
        {
          type: "callout",
          title: "Exemple",
          text: "Après avoir proposé un test d'une semaine, tu dis :\n« Que changerais-tu pour rendre ce test équitable ? »\n\nIl propose un ajustement.\n\nVous vous mettez d'accord ensemble sur la version finale.\nMaintenant vous êtes tous les deux responsables du plan.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Vérifie",
          text: "As-tu invité leur avis au lieu d'essayer de contrôler le résultat ?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Petite victoire",
          text: "Le plan vous appartient à tous les deux maintenant.",
          variant: "win",
        },
      ],
    },
  ],
};
