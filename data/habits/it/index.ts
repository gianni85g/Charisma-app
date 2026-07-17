import type { HabitDefinition } from "../types";

/*
  Italian habit overrides, keyed by lesson day. Partial by design: any day not
  present falls back to the English habit definition (see getHabitsForLesson /
  getHabitDefinitionById in ../index.ts). Habits persist by id only — the display
  layer re-resolves text from the definition at load time — so translating a
  habit here re-labels it live for existing users when they switch to Italian.
  `id` and `category` are kept identical to the English source (they are keys,
  not display copy).
*/
export const HABITS_IT: Partial<Record<number, HabitDefinition[]>> = {
  1: [
    {
      id: "day1_morning_breath",
      title: "Respiro del mattino (5 minuti)",
      description: "Inspira 4s, espira 6s per 5 minuti.",
      reflectivePrompt: "Il corpo si è sentito più rilassato?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
    {
      id: "day1_pause_before_speaking",
      title: "3 respiri prima di parlare",
      description: "Prima di una conversazione, fai 3 respiri lenti.",
      reflectivePrompt: "Hai sentito più calma mentre parlavi?",
      durationDays: 5,
      day: 1,
      category: "Calm",
    },
  ],
  2: [
    {
      id: "day2_warm_presence",
      title: "Contatto visivo caldo",
      description:
        "In 3 conversazioni, mantieni il contatto visivo e un piccolo sorriso.",
      reflectivePrompt: "Hai sentito calma e naturalezza?",
      durationDays: 5,
      day: 2,
      category: "Body",
    },
  ],
  3: [
    {
      id: "day3_posture_reset",
      title: "Reset postura 10 secondi",
      description: "3 volte oggi, raddrizza la schiena e rilassa le spalle.",
      reflectivePrompt: "Il corpo si è sentito più stabile?",
      durationDays: 5,
      day: 3,
      category: "Body",
    },
  ],
  4: [
    {
      id: "day4_pause_before_speaking",
      title: "Pausa prima di parlare",
      description:
        "2 volte oggi, tieni le mani ferme e fai una pausa prima di parlare.",
      reflectivePrompt: "La pausa ti ha dato più calma?",
      durationDays: 5,
      day: 4,
      category: "Body",
    },
  ],
  5: [
    {
      id: "day5_grounding_reset",
      title: "Prova un reset",
      description:
        "Prova 1 reset: 5-4-3-2-1, sciogli la tensione, dai un nome all'emozione o STOP.",
      reflectivePrompt: "Quale reset mi ha aiutato di più?",
      durationDays: 5,
      day: 5,
      category: "Calm",
    },
  ],
  6: [
    {
      id: "day6_slow_clear_voice",
      title: "Voce lenta e chiara",
      description:
        "In 2 conversazioni, rallenta e chiudi bene l'ultima parola.",
      reflectivePrompt: "La mia voce era più calma e chiara?",
      durationDays: 5,
      day: 6,
      category: "Voice",
    },
  ],
  7: [
    {
      id: "day7_use_space_well",
      title: "Usa bene lo spazio",
      description:
        "In 2 conversazioni, mettiti leggermente ad angolo e tieni il corpo aperto.",
      reflectivePrompt: "La mia posizione era naturale e comoda?",
      durationDays: 5,
      day: 7,
      category: "Body",
    },
  ],
  8: [
    {
      id: "day8_make_them_feel_heard",
      title: "Falli sentire ascoltati",
      description:
        "In 2 conversazioni, rifletti una frase prima di dare il tuo punto di vista.",
      reflectivePrompt: "L'altra persona si è sentita capita?",
      durationDays: 7,
      day: 8,
      category: "Listening",
    },
  ],
  9: [
    {
      id: "day9_match_one_cue",
      title: "Pratica di rispecchiamento",
      description:
        "In 2 conversazioni, allena il rispecchiamento naturale con un piccolo segnale.",
      reflectivePrompt: "La conversazione è stata più facile e naturale?",
      durationDays: 5,
      day: 9,
      category: "Listening",
    },
  ],
  10: [
    {
      id: "day10_presence_ritual",
      title: "Usa il tuo rituale",
      description:
        "Prima di una conversazione importante: respira, rilassati, focus e immagina la tua prima frase.",
      reflectivePrompt: "Il mio rituale mi ha dato più calma?",
      durationDays: 5,
      day: 10,
      category: "Calm",
    },
  ],
  11: [
    {
      id: "day11_voice_variety",
      title: "Pratica di varietà vocale",
      description:
        "In 2 conversazioni, usa una variazione: più piano, più lento o una parola in risalto.",
      reflectivePrompt: "La mia voce era più chiara e viva?",
      durationDays: 5,
      day: 11,
      category: "Voice",
    },
  ],
  12: [
    {
      id: "day12_pause_practice",
      title: "Pratica di pause",
      description:
        "In 3 conversazioni, usa una micro-pausa, una pausa d'impatto o il silenzio al posto di un intercalare.",
      reflectivePrompt: "Quale pausa mi è venuta più naturale oggi?",
      durationDays: 5,
      day: 12,
      category: "Voice",
    },
  ],
  13: [
    {
      id: "day13_visual_clarity",
      title: "Ciclo di gesti chiari",
      description:
        "In 2 conversazioni, usa un gesto (contare, aprire o dettaglio) per un'idea, poi torna alla quiete.",
      reflectivePrompt:
        "Il gesto era in linea con il significato? Mi sono fermato dopo il punto?",
      durationDays: 5,
      day: 13,
      category: "Body",
    },
  ],
  14: [
    {
      id: "day14_follow_one_thread",
      title: "Segui uno spunto",
      description:
        "In 2 conversazioni, scegli una parola, un tema o un dettaglio che nominano e continua da lì.",
      reflectivePrompt: "La conversazione è stata più facile e naturale?",
      durationDays: 5,
      day: 14,
      category: "Listening",
    },
  ],
  15: [
    {
      id: "day15_measured_vulnerability",
      title: "Una frase onesta",
      description:
        "Oggi, condividi una frase onesta su di te (emozione, sfida o sforzo), poi fai una domanda all'altra persona.",
      reflectivePrompt:
        "L'ho tenuta breve e ho riportato l'attenzione sull'altra persona?",
      durationDays: 5,
      day: 15,
      category: "Connection",
    },
  ],
  16: [
    {
      id: "day16_cpr_in_action",
      title: "Chiarezza in 3 righe",
      description:
        "In 2 conversazioni, di' il tuo punto in 3 righe: situazione, questione, prossimo passo.",
      reflectivePrompt: "Ho detto il punto con chiarezza in 3 righe?",
      durationDays: 5,
      day: 16,
      category: "Clarity",
    },
  ],
  17: [
    {
      id: "day17_short_story",
      title: "Storia in 4 parti",
      description:
        "In 1 conversazione, racconta una storia breve con: cosa è successo, la difficoltà, cosa hai fatto e il risultato.",
      reflectivePrompt: "Ho usato tutte e 4 le parti e l'ho tenuta breve?",
      durationDays: 5,
      day: 17,
      category: "Clarity",
    },
  ],
  18: [
    {
      id: "day18_specific_language",
      title: "Specifico + prossimo passo",
      description:
        "In 2 conversazioni, sostituisci una frase vaga con un dettaglio specifico e chiudi con un prossimo passo chiaro.",
      reflectivePrompt:
        "Ho sostituito qualcosa di vago e reso chiara la prossima azione?",
      durationDays: 5,
      day: 18,
      category: "Clarity",
    },
  ],
  19: [
    {
      id: "day19_group_clarity",
      title: "Obiettivo, percorso, risultato",
      description:
        "In 1 conversazione di gruppo, di' con chiarezza l'obiettivo, le 2-3 parti e il risultato finale.",
      reflectivePrompt:
        "Ho dato al gruppo un inizio, un percorso e una chiusura chiari?",
      durationDays: 5,
      day: 19,
      category: "Clarity",
    },
  ],
  20: [
    {
      id: "day20_combine_skills",
      title: "Un punto di forza + uno debole",
      description:
        "In 1 conversazione, usa un'abilità forte e aggiungi una più debole (pausa, gesto o struttura chiara).",
      durationDays: 5,
      day: 20,
      reflectivePrompt:
        "Ho aggiunto un'abilità più debole restando chiaro e naturale?",
      category: "Practice",
    },
  ],
  21: [
    {
      id: "day21_notice_emotion",
      title: "Nota l'emozione",
      description:
        "In 1 conversazione, nota un'emozione e nominala nella tua testa prima di rispondere.",
      durationDays: 5,
      day: 21,
      reflectivePrompt: "Notare l'emozione ha cambiato come ho risposto?",
      category: "Listening",
    },
  ],
  22: [
    {
      id: "day22_notice_mismatch",
      title: "Nota una discordanza",
      description:
        "In 1 conversazione, nota una discordanza tra parole, tono o corpo prima di rispondere.",
      durationDays: 5,
      day: 22,
      reflectivePrompt: "Cosa ho notato oltre le parole?",
      category: "Listening",
    },
  ],
  23: [
    {
      id: "day23_one_small_match",
      title: "Rispecchia un segnale",
      description:
        "In 1 conversazione, rispecchia un segnale del corpo (postura o inclinazione) o della voce (ritmo o tono).",
      reflectivePrompt: "Cosa ho rispecchiato? È stato naturale?",
      durationDays: 5,
      day: 23,
      category: "Listening",
    },
  ],
  24: [
    {
      id: "day24_catch_and_name",
      title: "Cogli e nomina",
      description:
        "In 1 conversazione, quando senti tensione, fermati e nomina in silenzio l'emozione prima di parlare.",
      reflectivePrompt:
        "Dare un nome all'emozione ha cambiato la tua reazione?",
      durationDays: 5,
      day: 24,
      category: "Listening",
    },
  ],
  25: [
    {
      id: "day25_say_one_true_thing",
      title: "Una frase vera",
      description:
        "In 1 conversazione, di' la tua idea in 1 breve frase in prima persona.",
      reflectivePrompt: "Era chiara e diretta?",
      durationDays: 6,
      day: 25,
      category: "Clarity",
    },
  ],
  26: [
    {
      id: "day26_warm_start_clear_end",
      title: "Prima caldo, poi chiaro",
      description:
        "In 1 conversazione, riconosci prima, poi di' 1 prossimo passo chiaro.",
      reflectivePrompt: "Sono suonato sia gentile sia chiaro?",
      durationDays: 6,
      day: 26,
      category: "Connection",
    },
  ],
  27: [
    {
      id: "day27_finish_then_return",
      title: "Finisci, poi restituisci",
      description:
        "In 1 conversazione, se ti interrompono, di' fammi finire e concludi con calma il tuo punto, poi restituisci la parola.",
      reflectivePrompt: "Ho tenuto il mio posto senza suonare teso?",
      durationDays: 6,
      day: 27,
      category: "Connection",
    },
  ],
  28: [
    {
      id: "day28_acknowledge_then_add",
      title: "Dissenti in modo equo",
      description:
        "In 1 dissenso, di' il suo punto, poi aggiungi la tua preoccupazione in 1 frase.",
      reflectivePrompt:
        "Ho rappresentato la sua idea in modo equo prima di aggiungere la mia?",
      durationDays: 6,
      day: 28,
      category: "Connection",
    },
  ],
  29: [
    {
      id: "day29_guide_without_pushing",
      title: "Guida senza spingere",
      description: "In 1 conversazione, fai 1 domanda, poi offri 1 opzione.",
      reflectivePrompt: "È sembrata una guida, non una pressione?",
      durationDays: 6,
      day: 29,
      category: "Connection",
    },
  ],
  30: [
    {
      id: "day30_one_skill_one_trigger",
      title: "Un'abilità, un momento",
      description:
        "Scegli 1 abilità e 1 momento (prima di parlare, quando ti interrompono) e usala ogni volta che capita oggi.",
      reflectivePrompt:
        "Ho usato la mia abilità ogni volta che il momento è capitato?",
      durationDays: 7,
      day: 30,
      category: "Practice",
    },
  ],
};
