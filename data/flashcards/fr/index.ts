import type { Flashcard } from "@/data/lessons/types";

/*
  French flashcard overrides, keyed by day. Partial by design: any day not
  present falls back to English (see getFlashcardsForLesson in ../index.ts).
  Add translated decks per day as content lands.
*/
export const FLASHCARDS_FR: Partial<Record<number, Flashcard[]>> = {
  1: [
    {
      id: 1,
      question: "Que signifie la présence dans cette leçon ?",
      answer:
        "La présence, c'est être pleinement attentif à la personne en face de toi, sans précipitation ni distraction.",
    },
    {
      id: 2,
      question: "Qu'est-ce qu'une base calme ?",
      answer:
        "Une base calme est un état intérieur stable qui t'aide à rester ancré plutôt que réactif.",
    },
    {
      id: 3,
      question: "Comment la respiration influence-t-elle la présence ?",
      answer:
        "La respiration lente détend ton corps, ralentit ta voix et clarifie ton esprit, créant une présence calme.",
    },
    {
      id: 4,
      question: "Qu'est-ce que la Pause Puissante ?",
      answer:
        "La Pause Puissante est une courte pause de respiration (inspire 4s, expire 6s) qui t'aide à répondre avec calme sous pression.",
    },
    {
      id: 5,
      question: "Qu'est-ce qu'un ancrage physique ?",
      answer:
        "Un ancrage physique est un geste du quotidien (comme ouvrir une porte) qui te rappelle de revenir à la présence.",
    },
  ],
  2: [
    {
      id: 1,
      question: "Que signifie la chaleur du visage dans cette leçon ?",
      answer:
        "La chaleur du visage, c'est avoir une expression détendue et ouverte qui met les autres à l'aise et les accueille.",
    },
    {
      id: 2,
      question: "Qu'est-ce qu'un visage neutre et détendu ?",
      answer:
        "Un visage neutre et détendu, c'est une mâchoire relâchée, les lèvres légèrement remontées et un regard doux. Ni sérieux, ni souriant, juste calme et ouvert.",
    },
    {
      id: 3,
      question: "Quel est le rythme naturel du contact visuel ?",
      answer:
        "Regarde 2 à 5 secondes, détourne brièvement le regard sur le côté, puis reviens. Environ 70 % en écoutant, 50 % en parlant.",
    },
    {
      id: 4,
      question: "Pourquoi est-il important d'accorder le visage et les mots ?",
      answer:
        "Quand ton visage, ta voix et tes mots s'accordent, les gens te font plus confiance. Des signaux discordants créent la confusion.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui rend un sourire authentique ?",
      answer:
        "Un vrai sourire fait intervenir les yeux et les joues, pas seulement la bouche. Il vient de penser à quelque chose de sincèrement chaleureux.",
    },
  ],
  3: [
    {
      id: 1,
      question: "À quoi ressemble une posture calme ?",
      answer:
        "Pieds stables, poitrine ouverte, épaules détendues et menton à l'horizontale.",
    },
    {
      id: 2,
      question: "Qu'est-ce que le reset de 10 secondes ?",
      answer:
        "Un reset rapide : pieds stables, tiens-toi droit, ouvre la poitrine, détends les épaules, menton à l'horizontale et respiration lente.",
    },
    {
      id: 3,
      question: "Comment s'asseoir avec calme ?",
      answer:
        "Pieds à plat, colonne droite, poitrine ouverte et mains visibles.",
    },
    {
      id: 4,
      question: "Qu'est-ce qu'un reset privé ?",
      answer: "Se tenir droit et respirer lentement avant un moment important.",
    },
    {
      id: 5,
      question: "Pourquoi la posture influence-t-elle l'assurance ?",
      answer:
        "La posture change ta respiration et la tension de ton corps, ce qui change à quel point tu te sens stable.",
    },
  ],
  4: [
    {
      id: 1,
      question: "Que font les mouvements nerveux ?",
      answer: "Ils distraient les gens et affaiblissent ton message.",
    },
    {
      id: 2,
      question: "Qu'est-ce qu'une position de repos ?",
      answer: "Une position du corps calme qui remplace ton tic principal.",
    },
    {
      id: 3,
      question: "Pourquoi utiliser des points d'appui ?",
      answer:
        "Ils aident ton corps à rester calme avant que l'agitation commence.",
    },
    {
      id: 4,
      question: "Que sont des gestes clairs ?",
      answer:
        "Un seul geste clair pour un point clé, puis tes mains reviennent au repos.",
    },
    {
      id: 5,
      question: "Pourquoi utiliser bouge, pause, parle ?",
      answer: "Ça aide les gens à se concentrer sur tes mots.",
    },
  ],
  5: [
    {
      id: 1,
      question: "Que fait le reset 5-4-3-2-1 ?",
      answer: "Il ramène ton attention au présent.",
    },
    {
      id: 2,
      question: "Pourquoi relâcher les muscles ?",
      answer: "Ça aide ton corps à se détendre.",
    },
    {
      id: 3,
      question: "Pourquoi nommer l'émotion ?",
      answer: "Ça t'aide à comprendre l'émotion et à moins réagir.",
    },
    {
      id: 4,
      question: "À quoi sert STOP ?",
      answer: "Il t'aide à faire une pause avant de réagir.",
    },
    {
      id: 5,
      question: "Pourquoi l'ancrage est-il important ?",
      answer: "Il t'aide à rester calme et à répondre plus clairement.",
    },
  ],
  6: [
    {
      id: 1,
      question: "Que signifie parler sur le souffle ?",
      answer: "Ça signifie dire une courte phrase à chaque expiration.",
    },
    {
      id: 2,
      question: "Pourquoi ralentir un peu ?",
      answer: "Ça rend ta voix plus claire et plus calme.",
    },
    {
      id: 3,
      question: "Que signifie terminer le dernier mot ?",
      answer: "Ça signifie terminer la phrase clairement sur un ton plus bas.",
    },
    {
      id: 4,
      question: "Par quoi remplacer les mots de remplissage ?",
      answer: "Une courte pause.",
    },
    {
      id: 5,
      question: "Pourquoi ralentir aide-t-il ?",
      answer: "Ça rend ta voix plus claire et plus calme.",
    },
  ],
  7: [
    {
      id: 1,
      question: "Pourquoi se tenir légèrement de biais ?",
      answer:
        "Ça réduit la pression et paraît plus naturel que de faire face directement à quelqu'un.",
    },
    {
      id: 2,
      question: "Que créent les barrières physiques ?",
      answer: "Elles créent de la distance et te font paraître moins ouvert.",
    },
    {
      id: 3,
      question: "Que montre un léger penchant en avant ?",
      answer: "Il montre de l'attention et de l'intérêt.",
    },
    {
      id: 4,
      question: "Quelle est une bonne distance de départ ?",
      answer: "Environ une longueur de bras.",
    },
    {
      id: 5,
      question: "Pourquoi le positionnement compte-t-il ?",
      answer:
        "Il change à quel point les gens se sentent à l'aise et connectés.",
    },
  ],
  8: [
    {
      id: 1,
      question: "Qu'est-ce que la boucle reformuler, puis demander ?",
      answer:
        "Reformuler ce que tu as entendu, puis poser une question ouverte.",
    },
    {
      id: 2,
      question: "Pourquoi une courte pause est-elle utile ?",
      answer:
        "Elle t'aide à éviter d'interrompre et montre une attention calme.",
    },
    {
      id: 3,
      question: "Pourquoi nommer une émotion ?",
      answer: "Ça aide l'autre à se sentir compris.",
    },
    {
      id: 4,
      question: "Qu'est-ce qu'il faut éviter sauf si on te le demande ?",
      answer: "Donner des conseils trop tôt.",
    },
    {
      id: 5,
      question: "Pourquoi les questions ouvertes sont-elles importantes ?",
      answer: "Elles gardent l'attention sur l'autre personne.",
    },
  ],
  9: [
    {
      id: 1,
      question: "Qu'est-ce que le miroir naturel ?",
      answer: "C'est refléter doucement un petit signal chez l'autre personne.",
    },
    {
      id: 2,
      question: "Pourquoi le miroir doit-il rester petit ?",
      answer: "Parce que trop d'alignement paraît faux.",
    },
    {
      id: 3,
      question: "Que peux-tu refléter dans le langage corporel ?",
      answer: "La posture, l'inclinaison ou l'angle de la tête.",
    },
    {
      id: 4,
      question: "Que peux-tu refléter dans la voix ?",
      answer: "Le rythme, le ton ou l'énergie.",
    },
    {
      id: 5,
      question: "Quand le miroir fonctionne-t-il le mieux ?",
      answer: "Quand il est différé, petit et naturel.",
    },
  ],
  10: [
    {
      id: 1,
      question: "Pourquoi faire le point sur tes compétences ?",
      answer: "Pour voir ce qui est solide et ce qui doit être travaillé.",
    },
    {
      id: 2,
      question: "Quelles sont les 4 parties du rituel ?",
      answer: "Souffle, relâche, focus, visualise.",
    },
    {
      id: 3,
      question: "Quand une compétence est-elle réelle ?",
      answer: "Quand tu l'utilises dans de vraies situations.",
    },
    {
      id: 4,
      question: "À quoi sert un reset après l'échange ?",
      answer: "Il t'aide à relâcher la tension restante.",
    },
    {
      id: 5,
      question: "Pourquoi se concentrer sur une seule compétence ?",
      answer: "Pour progresser plus vite sans surcharge.",
    },
  ],
  11: [
    {
      id: 1,
      question: "Pourquoi parler plus doucement sur les mots importants ?",
      answer: "Ça peut faire écouter les gens plus attentivement.",
    },
    {
      id: 2,
      question: "Pourquoi changer de ton sur les mots clés ?",
      answer: "Ça aide ta voix à sonner moins plate et plus naturelle.",
    },
    {
      id: 3,
      question: "Qu'est-ce qu'un rythme court et fluide ?",
      answer:
        "Un rythme court sonne clair et fort. Un rythme fluide sonne facile et naturel.",
    },
    {
      id: 4,
      question: "Que signifie accentuer un mot ?",
      answer: "Ça signifie faire ressortir un mot important.",
    },
    {
      id: 5,
      question: "Pourquoi utiliser la variété vocale ?",
      answer: "Ça rend ta voix plus claire et plus intéressante.",
    },
  ],
  12: [
    {
      id: 1,
      question: "À quoi sert une micro-pause ?",
      answer: "Elle rend ta parole plus lente et plus facile à suivre.",
    },
    {
      id: 2,
      question: "À quoi sert une pause d'impact ?",
      answer: "Elle fait paraître les mots suivants plus importants.",
    },
    {
      id: 3,
      question: "Par quoi remplacer un mot de remplissage ?",
      answer: "Une courte respiration silencieuse.",
    },
    {
      id: 4,
      question: "Pourquoi utiliser des phrases courtes ?",
      answer: "Elles rendent les idées plus faciles à dire clairement.",
    },
    {
      id: 5,
      question: "Pourquoi le silence peut-il aider ta parole ?",
      answer: "Il te donne, à toi et à l'auditeur, plus de temps.",
    },
  ],
  13: [
    {
      id: 1,
      question: "Pourquoi garder les gestes petits ?",
      answer:
        "Des gestes plus petits sont plus faciles à maîtriser et créent moins de bruit visuel.",
    },
    {
      id: 2,
      question: "Que montrent des paumes ouvertes ?",
      answer:
        "Elles montrent de l'ouverture et peuvent rendre ton message plus digne de confiance.",
    },
    {
      id: 3,
      question: "Pourquoi un geste doit-il correspondre au message ?",
      answer: "Ça rend l'idée plus facile à comprendre.",
    },
    {
      id: 4,
      question: "Qu'est-ce qu'une position de repos calme ?",
      answer:
        "Une position naturelle des mains à laquelle tu reviens quand tu ne fais pas de gestes.",
    },
    {
      id: 5,
      question: "Pourquoi le langage corporel compte-t-il ?",
      answer:
        "Il aide les gens à faire confiance à ton message et à le comprendre.",
    },
  ],
  14: [
    {
      id: 1,
      question: "Qu'est-ce qu'un fil de conversation ?",
      answer: "Une partie de ce que l'autre a dit que tu peux continuer.",
    },
    {
      id: 2,
      question: "À quoi sert l'écho ?",
      answer: "Il aide l'autre à en dire plus.",
    },
    {
      id: 3,
      question: "Pourquoi partager brièvement ?",
      answer: "Ça garde la conversation équilibrée sans la centrer sur toi.",
    },
    {
      id: 4,
      question: "Qu'est-ce qui peut relancer une conversation qui retombe ?",
      answer: "Une observation simple et une question légère.",
    },
    {
      id: 5,
      question: "Pourquoi la fluidité compte-t-elle dans une conversation ?",
      answer: "Elle rend la conversation plus facile et plus naturelle.",
    },
  ],
  15: [
    {
      id: 1,
      question: "Qu'est-ce qu'une honnêteté simple ?",
      answer: "Partager quelque chose de vrai de façon calme et brève.",
    },
    {
      id: 2,
      question: "Pourquoi le partage doit-il correspondre à la relation ?",
      answer: "Parce que la confiance se construit par étapes.",
    },
    {
      id: 3,
      question: "Qu'est-ce qui rend une histoire ancrée ?",
      answer: "Dire ce qui s'est passé et ce que tu as fait.",
    },
    {
      id: 4,
      question: "Qu'est-ce que la vérification anti-trop-partage ?",
      answer: "Une courte pause pour te demander pourquoi tu veux le partager.",
    },
    {
      id: 5,
      question:
        "Pourquoi une petite honnêteté peut-elle construire la confiance ?",
      answer:
        "Parce qu'elle aide les gens à se sentir en sécurité et connectés.",
    },
  ],
  16: [
    {
      id: 1,
      question: "Pourquoi une structure claire aide-t-elle ?",
      answer: "Elle rend ton message plus facile à suivre.",
    },
    {
      id: 2,
      question: "Qu'est-ce qui vient après le contexte ?",
      answer: "Le problème.",
    },
    {
      id: 3,
      question: "Qu'est-ce qui devrait venir après le problème ?",
      answer: "L'étape suivante ou la recommandation.",
    },
    {
      id: 4,
      question: "Pourquoi éliminer le superflu ?",
      answer: "Ça t'aide à aller au but plus vite.",
    },
    {
      id: 5,
      question: "Pourquoi mettre le point principal en premier à l'écrit ?",
      answer: "Ça rend le message plus facile à parcourir et à comprendre.",
    },
  ],
  17: [
    {
      id: 1,
      question: "Quelles sont les 4 parties de l'histoire ?",
      answer: "Situation, difficulté, solution, réussite.",
    },
    {
      id: 2,
      question: "Pourquoi commencer là où ça devient intéressant ?",
      answer: "Ça donne aux gens envie d'entendre la suite.",
    },
    {
      id: 3,
      question: "Pourquoi utiliser un seul résultat clair ?",
      answer: "Ça rend l'histoire plus réelle et plus crédible.",
    },
    {
      id: 4,
      question: "Pourquoi utiliser « mais » et « donc » ?",
      answer: "Ils font avancer l'histoire.",
    },
    {
      id: 5,
      question: "Pourquoi garder les histoires courtes ?",
      answer: "Ça aide les gens à suivre le point.",
    },
  ],
  18: [
    {
      id: 1,
      question: "Pourquoi un langage précis aide-t-il ?",
      answer: "Il rend ton message plus facile à imaginer et à croire.",
    },
    {
      id: 2,
      question: "Qu'est-ce qui vient après la preuve ?",
      answer: "Le risque.",
    },
    {
      id: 3,
      question: "Qu'est-ce qui devrait venir après le risque ?",
      answer: "L'étape suivante.",
    },
    {
      id: 4,
      question: "Pourquoi nommer le risque calmement ?",
      answer: "Ça garde la conversation stable et crédible.",
    },
    {
      id: 5,
      question: "Pourquoi rendre l'étape suivante claire ?",
      answer: "Ça facilite l'action.",
    },
  ],
  19: [
    {
      id: 1,
      question: "Pourquoi nommer l'objectif tôt ?",
      answer: "Ça aide le groupe à se concentrer.",
    },
    {
      id: 2,
      question: "Pourquoi montrer le chemin ?",
      answer: "Ça aide les gens à suivre la conversation plus facilement.",
    },
    {
      id: 3,
      question: "Que devrais-tu faire quand le groupe s'égare ?",
      answer: "Le reconnaître brièvement, puis revenir à l'objectif principal.",
    },
    {
      id: 4,
      question: "Pourquoi terminer par le résultat ?",
      answer:
        "Pour que les gens sachent ce qui a été décidé et ce qui se passe ensuite.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui rend un leadership de groupe calme ?",
      answer: "Une direction claire sans force.",
    },
  ],
  20: [
    {
      id: 1,
      question: "Pourquoi faire le point sur tes compétences ?",
      answer: "Pour voir ce qui est solide et ce qui doit être travaillé.",
    },
    {
      id: 2,
      question: "Pourquoi combiner un point fort avec un point faible ?",
      answer: "Une compétence forte aide à soutenir une plus faible.",
    },
    {
      id: 3,
      question: "Que devrais-tu faire d'abord face à l'opposition ?",
      answer: "Faire une pause.",
    },
    {
      id: 4,
      question: "Pourquoi choisir une seule compétence à travailler ?",
      answer: "Pour progresser plus vite sans surcharge.",
    },
    {
      id: 5,
      question: "Qu'est-ce que l'intégration ?",
      answer:
        "Utiliser plusieurs compétences ensemble dans de vraies situations.",
    },
  ],
  21: [
    {
      id: 1,
      question: "Qu'est-ce que tu devrais écouter en plus des mots ?",
      answer: "Le ton, le rythme, les pauses et la tension du visage.",
    },
    {
      id: 2,
      question: "Qu'est-ce qui vient en premier dans la boucle d'empathie ?",
      answer: "Reformuler ce qu'ils ressentent ou veulent dire.",
    },
    {
      id: 3,
      question: "Qu'est-ce qui vient après la reformulation ?",
      answer: "Une question ouverte.",
    },
    {
      id: 4,
      question: "Comment ton corps peut-il soutenir l'écoute ?",
      answer:
        "Avec un visage doux, un léger penchant, un petit hochement de tête et des encouragements calmes.",
    },
    {
      id: 5,
      question: "Pourquoi faire une courte pause avant de répondre ?",
      answer:
        "Ça montre de la patience et aide la conversation à aller plus loin.",
    },
  ],
  22: [
    {
      id: 1,
      question: "Quelles sont les trois couches à remarquer ?",
      answer: "Les mots, le ton et le corps.",
    },
    {
      id: 2,
      question: "Qu'est-ce que la température sociale ?",
      answer:
        "Le ton émotionnel de la pièce, comme chaleureux, neutre ou tendu.",
    },
    {
      id: 3,
      question: "Qu'est-ce qu'un décalage ?",
      answer: "Quand les mots et les signaux ne s'accordent pas.",
    },
    {
      id: 4,
      question: "Comment devrais-tu répondre au sous-texte ?",
      answer: "Avec douceur, sans pression.",
    },
    {
      id: 5,
      question: "Pourquoi les signaux sociaux comptent-ils ?",
      answer: "Ils t'aident à remarquer ce qui se passe vraiment.",
    },
  ],
  23: [
    {
      id: 1,
      question: "Que devrais-tu refléter en premier ?",
      answer: "Un petit signal corporel ou vocal.",
    },
    {
      id: 2,
      question: "Pourquoi le miroir doit-il rester subtil ?",
      answer: "Trop de copie paraît faux.",
    },
    {
      id: 3,
      question: "Que signifie « rejoindre, puis guider » ?",
      answer:
        "Rejoindre d'abord l'énergie de l'autre, puis la guider en douceur.",
    },
    {
      id: 4,
      question: "Que devrais-tu faire si le miroir paraît faux ?",
      answer: "Revenir plus près de ta base naturelle.",
    },
    {
      id: 5,
      question: "Pourquoi le miroir naturel aide-t-il ?",
      answer: "Il aide les gens à se sentir plus à l'aise.",
    },
  ],
  24: [
    {
      id: 1,
      question: "Pourquoi remarquer les émotions dans le corps d'abord ?",
      answer:
        "Parce que les émotions apparaissent souvent dans le corps avant que l'esprit réagisse.",
    },
    {
      id: 2,
      question: "Que fait le fait de changer l'histoire ?",
      answer: "Cela aide à réduire la réaction émotionnelle.",
    },
    {
      id: 3,
      question: "À quoi sert de prendre du recul ?",
      answer: "Cela crée de l'espace pour penser plus clairement.",
    },
    {
      id: 4,
      question: "Pourquoi vérifier les suppositions ?",
      answer:
        "Pour éviter de réagir à une histoire qui n'est peut-être pas vraie.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui crée la stabilité émotionnelle ?",
      answer: "La conscience, l'espace et une réponse plus calme.",
    },
  ],
  25: [
    {
      id: 1,
      question: "Pourquoi ralentir avant de dire quelque chose d'important ?",
      answer:
        "Parce qu'un début calme rend tes mots plus faciles à remarquer et à prendre au sérieux.",
    },
    {
      id: 2,
      question: "Que fait une formulation sincère ?",
      answer:
        "Elle t'aide à partir de ce qui est vrai pour toi au lieu de paraître vague.",
    },
    {
      id: 3,
      question: "Pourquoi utiliser une phrase en « je » ?",
      answer: "Elle rend ton message plus honnête, direct et personnel.",
    },
    {
      id: 4,
      question: "Qu'est-ce qui rend une idée courte forte ?",
      answer: "Une idée claire, un exemple simple, puis s'arrêter.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui donne plus de sens aux mots ?",
      answer: "L'honnêteté, la clarté et une manière calme de les dire.",
    },
  ],
  26: [
    {
      id: 1,
      question: "Que la chaleur aide-t-elle les gens à ressentir ?",
      answer: "La chaleur aide les gens à se sentir détendus et en sécurité.",
    },
    {
      id: 2,
      question: "Que la clarté aide-t-elle les gens à ressentir ?",
      answer: "La clarté aide les gens à faire confiance à ta direction.",
    },
    {
      id: 3,
      question: "Quelle est la meilleure séquence dans un moment tendu ?",
      answer: "Reconnaître d'abord, puis guider clairement.",
    },
    {
      id: 4,
      question: "Qu'est-ce qui rend une limite efficace ?",
      answer: "Elle est calme, respectueuse et directe.",
    },
    {
      id: 5,
      question: "Que peut faire un ancrage visuel ?",
      answer: "Il aide la pièce à se concentrer et rend tes mots plus ancrés.",
    },
  ],
  27: [
    {
      id: 1,
      question: "Qu'est-ce qu'un maintien verbal ?",
      answer:
        "Une courte phrase calme qui t'aide à finir ton point avant que l'autre personne parle.",
    },
    {
      id: 2,
      question: "Pourquoi utiliser un maintien non verbal ?",
      answer: "Il aide ton corps à soutenir la limite sans paraître agressif.",
    },
    {
      id: 3,
      question: "Pourquoi répéter la promesse ?",
      answer:
        "Ça montre à l'autre personne qu'elle sera entendue, ce qui réduit la tension.",
    },
    {
      id: 4,
      question:
        "Qu'est-ce qui rend efficace une réponse calme à une interruption ?",
      answer:
        "Un ton posé, une limite claire et rendre la parole avec respect.",
    },
    {
      id: 5,
      question: "Pourquoi poser une règle de groupe ?",
      answer:
        "Elle protège l'espace de parole de tous et améliore toute la conversation.",
    },
  ],
  28: [
    {
      id: 1,
      question: "Pourquoi trouver le mérite d'abord ?",
      answer:
        "Parce que nommer ce qui est valable aide l'autre personne à se sentir comprise.",
    },
    {
      id: 2,
      question: "Qu'est-ce que la méthode de l'homme d'acier ?",
      answer:
        "Elle consiste à reformuler le point de vue de l'autre personne avec justesse avant d'ajouter ta préoccupation.",
    },
    {
      id: 3,
      question: "Pourquoi définir un petit test ?",
      answer:
        "Parce qu'un test fait passer la conversation de l'opinion à la preuve.",
    },
    {
      id: 4,
      question: "Pourquoi inviter leur réponse ?",
      answer:
        "Parce que les gens soutiennent davantage les plans quand ils aident à les façonner.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui rend un désaccord respectueux ?",
      answer:
        "Rester calme, juste, clair et concentré sur l'idée au lieu d'attaquer la personne.",
    },
  ],
  29: [
    {
      id: 1,
      question:
        "Pourquoi l'influence respectueuse fonctionne-t-elle mieux que la pression ?",
      answer:
        "Parce que les gens restent plus ouverts quand ils se sentent respectés.",
    },
    {
      id: 2,
      question: "Qu'est-ce que les bonnes questions aident les gens à faire ?",
      answer:
        "Elles aident les gens à penser clairement et à tirer leurs propres conclusions.",
    },
    {
      id: 3,
      question: "Pourquoi présenter les idées comme des options ?",
      answer:
        "Parce que les options paraissent plus légères et invitent à la collaboration.",
    },
    {
      id: 4,
      question: "Que signifie SBI ?",
      answer: "Situation, Comportement, Impact.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui rend un retour juste ?",
      answer: "Des faits précis, un impact clair et aucun reproche.",
    },
  ],
  30: [
    {
      id: 1,
      question:
        "Pourquoi faire le point sur tes progrès à la fin du parcours ?",
      answer:
        "Parce que voir ta progression t'aide à remarquer ce qui te paraît déjà plus naturel.",
    },
    {
      id: 2,
      question: "Pourquoi définir ton style de communication ?",
      answer:
        "Parce que nommer ton style rend plus facile de l'utiliser volontairement.",
    },
    {
      id: 3,
      question:
        "Pourquoi utiliser la respiration et la posture avec tes mots de style ?",
      answer:
        "Parce que le corps apprend par la répétition et commence à s'accorder avec l'identité.",
    },
    {
      id: 4,
      question: "Pourquoi choisir un seul objectif à long terme ?",
      answer:
        "Parce qu'un objectif clair est plus facile à continuer de pratiquer dans la vie quotidienne.",
    },
    {
      id: 5,
      question: "Qu'est-ce qui aide la pratique à devenir une partie de toi ?",
      answer:
        "Répéter les compétences qui te correspondent jusqu'à ce qu'elles paraissent naturelles.",
    },
  ],
};
