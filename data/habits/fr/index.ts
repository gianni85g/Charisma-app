import type { HabitDefinition } from "../types";

/*
  French habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only, so
  translating a habit here re-labels it live on switch to French.
*/
export const HABITS_FR: Partial<Record<number, HabitDefinition[]>> = {
  1: [
    {
      id: "day1_morning_breath",
      title: "Respiration du matin (5 minutes)",
      description: "Inspire 4s, expire 6s pendant 5 minutes.",
      reflectivePrompt: "Ton corps s'est-il senti plus détendu ?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
    {
      id: "day1_pause_before_speaking",
      title: "3 respirations avant de parler",
      description: "Avant une conversation, prends 3 respirations lentes.",
      reflectivePrompt: "T'es-tu senti plus calme en parlant ?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
  ],
  2: [
    {
      id: "day2_warm_presence",
      title: "Contact visuel chaleureux",
      description:
        "Dans 3 conversations, garde le contact visuel et un petit sourire.",
      reflectivePrompt: "T'es-tu senti calme et naturel ?",
      durationDays: 5,
      day: 2,
      category: "Body",
    },
  ],
  3: [
    {
      id: "day3_posture_reset",
      title: "Reset de posture (10 s)",
      description:
        "3 fois aujourd'hui, tiens-toi droit et détends tes épaules.",
      reflectivePrompt: "Ton corps s'est-il senti plus stable ?",
      durationDays: 5,
      day: 3,
      category: "Body",
    },
  ],
  4: [
    {
      id: "day4_pause_before_speaking",
      title: "Pause avant de parler",
      description:
        "2 fois aujourd'hui, garde les mains immobiles et fais une pause avant de parler.",
      reflectivePrompt: "La pause t'a-t-elle fait sentir plus calme ?",
      durationDays: 5,
      day: 4,
      category: "Body",
    },
  ],
  5: [
    {
      id: "day5_grounding_reset",
      title: "Essaie un reset",
      description:
        "Essaie 1 reset : 5-4-3-2-1, relâcher la tension, nommer l'émotion ou STOP.",
      reflectivePrompt: "Quel reset m'a le plus aidé ?",
      durationDays: 5,
      day: 5,
      category: "Calm",
    },
  ],
  6: [
    {
      id: "day6_slow_clear_voice",
      title: "Voix lente et claire",
      description:
        "Dans 2 conversations, ralentis et termine ton dernier mot clairement.",
      reflectivePrompt: "Ai-je sonné plus calme et plus clair ?",
      durationDays: 5,
      day: 6,
      category: "Voice",
    },
  ],
  7: [
    {
      id: "day7_use_space_well",
      title: "Utilise bien l'espace",
      description:
        "Dans 2 conversations, tiens-toi légèrement de biais et garde ton corps ouvert.",
      reflectivePrompt: "Ma position a-t-elle paru naturelle et confortable ?",
      durationDays: 5,
      day: 7,
      category: "Body",
    },
  ],
  8: [
    {
      id: "day8_make_them_feel_heard",
      title: "Fais-leur sentir qu'ils sont entendus",
      description:
        "Dans 2 conversations, reformule une phrase avant de partager ton avis.",
      reflectivePrompt: "L'autre personne s'est-elle sentie comprise ?",
      durationDays: 7,
      day: 8,
      category: "Listening",
    },
  ],
  9: [
    {
      id: "day9_match_one_cue",
      title: "Entraîne le miroir",
      description:
        "Dans 2 conversations, entraîne le miroir naturel avec un petit signal.",
      reflectivePrompt:
        "La conversation a-t-elle paru plus facile et naturelle ?",
      durationDays: 5,
      day: 9,
      category: "Listening",
    },
  ],
  10: [
    {
      id: "day10_presence_ritual",
      title: "Utilise ton rituel",
      description:
        "Avant un échange important, respire, détends-toi, concentre-toi et imagine ta première phrase.",
      reflectivePrompt: "Mon rituel m'a-t-il aidé à me sentir plus calme ?",
      durationDays: 5,
      day: 10,
      category: "Calm",
    },
  ],
  11: [
    {
      id: "day11_voice_variety",
      title: "Entraîne la variété vocale",
      description:
        "Dans 2 conversations, utilise un changement de voix : plus doux, plus lent ou accentue un mot.",
      reflectivePrompt: "Ma voix a-t-elle sonné plus claire et plus vivante ?",
      durationDays: 5,
      day: 11,
      category: "Voice",
    },
  ],
  12: [
    {
      id: "day12_pause_practice",
      title: "Entraîne les pauses",
      description:
        "Dans 3 conversations, utilise une micro-pause, une pause d'impact ou le silence à la place d'un mot de remplissage.",
      reflectivePrompt: "Quelle pause a paru la plus naturelle aujourd'hui ?",
      durationDays: 5,
      day: 12,
      category: "Voice",
    },
  ],
  13: [
    {
      id: "day13_visual_clarity",
      title: "Boucle de gestes clairs",
      description:
        "Dans 2 conversations, fais un geste de comptage, d'ouverture ou de détail pour une idée, puis reviens à l'immobilité.",
      reflectivePrompt:
        "Mon geste correspondait-il au sens ? Me suis-je arrêté de bouger après le point ?",
      durationDays: 5,
      day: 13,
      category: "Body",
    },
  ],
  14: [
    {
      id: "day14_follow_one_thread",
      title: "Suis un seul fil",
      description:
        "Dans 2 conversations, choisis un mot, un sujet ou un détail qu'ils mentionnent et continue à partir de là.",
      reflectivePrompt:
        "La conversation a-t-elle paru plus facile et naturelle ?",
      durationDays: 5,
      day: 14,
      category: "Listening",
    },
  ],
  15: [
    {
      id: "day15_measured_vulnerability",
      title: "Une phrase honnête",
      description:
        "Aujourd'hui, partage une phrase honnête sur toi (une émotion, un défi ou un effort), puis pose une question en retour.",
      reflectivePrompt:
        "L'ai-je gardée brève et ai-je ramené l'attention sur l'autre personne ?",
      durationDays: 5,
      day: 15,
      category: "Connection",
    },
  ],
  16: [
    {
      id: "day16_cpr_in_action",
      title: "Clarté en 3 lignes",
      description:
        "Dans 2 conversations, dis ton point en 3 lignes : situation, souci, étape suivante.",
      reflectivePrompt: "Ai-je dit le point clairement en 3 lignes ?",
      durationDays: 5,
      day: 16,
      category: "Clarity",
    },
  ],
  17: [
    {
      id: "day17_short_story",
      title: "Histoire en 4 parties",
      description:
        "Dans 1 conversation, raconte une courte histoire en utilisant : ce qui s'est passé, la difficulté, ce que tu as fait et le résultat.",
      reflectivePrompt:
        "Ai-je utilisé les 4 parties et l'ai-je gardée courte ?",
      durationDays: 5,
      day: 17,
      category: "Clarity",
    },
  ],
  18: [
    {
      id: "day18_specific_language",
      title: "Précis + étape suivante",
      description:
        "Dans 2 conversations, remplace une formulation vague par un détail précis et termine par une étape suivante claire.",
      reflectivePrompt:
        "Ai-je remplacé quelque chose de vague et rendu la prochaine action claire ?",
      durationDays: 5,
      day: 18,
      category: "Clarity",
    },
  ],
  19: [
    {
      id: "day19_group_clarity",
      title: "Objectif, chemin, résultat",
      description:
        "Dans 1 échange de groupe, dis l'objectif, les 2–3 parties et le résultat final clairement.",
      reflectivePrompt:
        "Ai-je donné au groupe un début, un chemin et une fin clairs ?",
      durationDays: 5,
      day: 19,
      category: "Clarity",
    },
  ],
  20: [
    {
      id: "day20_combine_skills",
      title: "Un point fort + un point faible",
      description:
        "Dans 1 conversation, utilise une compétence forte et ajoute une compétence plus faible (pause, geste ou structure claire).",
      durationDays: 5,
      day: 20,
      reflectivePrompt:
        "Ai-je ajouté une compétence plus faible tout en restant clair et naturel ?",
      category: "Practice",
    },
  ],
  21: [
    {
      id: "day21_notice_emotion",
      title: "Remarque l'émotion",
      description:
        "Dans 1 conversation, remarque une émotion et dis-la dans ta tête avant de répondre.",
      durationDays: 5,
      day: 21,
      reflectivePrompt:
        "Remarquer l'émotion a-t-il changé ma façon de répondre ?",
      category: "Listening",
    },
  ],
  22: [
    {
      id: "day22_notice_mismatch",
      title: "Remarque un décalage",
      description:
        "Dans 1 conversation, remarque un décalage entre les mots, le ton ou le corps avant de répondre.",
      durationDays: 5,
      day: 22,
      reflectivePrompt: "Qu'ai-je remarqué au-delà des mots ?",
      category: "Listening",
    },
  ],
  23: [
    {
      id: "day23_one_small_match",
      title: "Aligne-toi sur un signal",
      description:
        "Dans 1 conversation, aligne-toi sur un signal corporel (posture ou inclinaison) ou un signal vocal (rythme ou ton).",
      reflectivePrompt: "Sur quoi me suis-je aligné ? Était-ce naturel ?",
      durationDays: 5,
      day: 23,
      category: "Listening",
    },
  ],
  24: [
    {
      id: "day24_catch_and_name",
      title: "Attrape et nomme",
      description:
        "Dans 1 conversation, quand tu sens de la tension, fais une pause et nomme l'émotion en silence avant de parler.",
      reflectivePrompt: "Nommer l'émotion a-t-il changé ta réaction ?",
      durationDays: 5,
      day: 24,
      category: "Listening",
    },
  ],
  25: [
    {
      id: "day25_say_one_true_thing",
      title: "Une phrase vraie",
      description:
        "Dans 1 conversation, exprime ton point de vue en 1 courte phrase en « je ».",
      reflectivePrompt: "Était-ce clair et direct ?",
      durationDays: 6,
      day: 25,
      category: "Clarity",
    },
  ],
  26: [
    {
      id: "day26_warm_start_clear_end",
      title: "Chaleureux puis clair",
      description:
        "Dans 1 conversation, reconnais d'abord, puis énonce 1 étape suivante claire.",
      reflectivePrompt: "Ai-je paru à la fois bienveillant et clair ?",
      durationDays: 6,
      day: 26,
      category: "Connection",
    },
  ],
  27: [
    {
      id: "day27_finish_then_return",
      title: "Finis puis rends la parole",
      description:
        "Dans 1 conversation, si on t'interrompt, dis « laisse-moi finir » et termine calmement ton point, puis rends la parole.",
      reflectivePrompt: "Ai-je gardé ma place sans paraître tendu ?",
      durationDays: 6,
      day: 27,
      category: "Connection",
    },
  ],
  28: [
    {
      id: "day28_acknowledge_then_add",
      title: "Désaccord juste",
      description:
        "Dans 1 désaccord, énonce leur point, puis ajoute ta préoccupation en 1 phrase.",
      reflectivePrompt:
        "Ai-je représenté leur point de vue avec justesse avant d'ajouter le mien ?",
      durationDays: 6,
      day: 28,
      category: "Connection",
    },
  ],
  29: [
    {
      id: "day29_guide_without_pushing",
      title: "Guide sans forcer",
      description:
        "Dans 1 conversation, pose 1 question, puis propose 1 option.",
      reflectivePrompt:
        "Est-ce que ça a paru un accompagnement, pas une pression ?",
      durationDays: 6,
      day: 29,
      category: "Connection",
    },
  ],
  30: [
    {
      id: "day30_one_skill_one_trigger",
      title: "Une compétence, un moment",
      description:
        "Choisis 1 compétence et 1 moment (avant de parler, quand on t'interrompt) et utilise-la chaque fois que ça arrive aujourd'hui.",
      reflectivePrompt:
        "Ai-je utilisé ma compétence chaque fois que le moment est arrivé ?",
      durationDays: 7,
      day: 30,
      category: "Practice",
    },
  ],
};
