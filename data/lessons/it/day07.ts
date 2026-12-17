import { Lesson } from "../types";

/*
  Italian translation of day07. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day07: Lesson = {
  id: 7,
  day: 7,
  title: "Posizionati bene",
  description: "Mettiti in una posizione aperta e comoda.",
  estimatedDurationMinutes: 15,

  skillName: "Posizionamento calmo",
  identityFrame: "Una persona che usa lo spazio in modo calmo e naturale.",

  content: "",

  identityShift:
    "Stai diventando una persona che usa lo spazio con naturalezza.\nNon stai addosso alle persone.\nNon ti chiudi.\nTi posizioni in modo che gli altri si sentano a proprio agio.\nQuesta è tranquillità calma.",

  reflectionPrompts: [
    "Quale scelta di posizione mi ha aiutato di più oggi?",
    "Quando la distanza non era quella giusta?",
    "Domani mi concentrerò su: angolazione, barriere o spazio personale.",
  ],

  videos: [
    {
      label: "7 Tips to Attract the Right People",
      url: "https://www.youtube.com/watch?v=ggibBdWkGro",
    },
    {
      label: "Nonverbal Code: Proxemics",
      url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
    },
    {
      label: "Proxemics in Nonverbal Communication",
      url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "Lo spazio tra le persone cambia come si sente un'interazione.\nIl Giorno 6 hai allenato una voce calma. Oggi alleni un posizionamento calmo.\nDistanza, angolazione e spazio aperto rendono una conversazione più facile.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "Piccoli errori di posizione creano pressione.\nTroppo vicino mette a disagio, troppo frontale risulta intenso, e gli oggetti davanti al corpo comunicano chiusura.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Un buon uso dello spazio appare aperto, non forzato.\nUna leggera angolazione è più comoda. Un corpo aperto è più caldo. Meno pressione crea più connessione.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Mettiti leggermente ad angolo",
      description: "Girati un po' invece di stare frontale.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ruota il corpo di circa 30-45 gradi.",
            "Tieni testa e sguardo verso la persona.",
            "Tieni il petto aperto.",
            "Rilassa le spalle.",
            "Nota se l'interazione diventa più facile.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Stare esattamente di fronte a una persona può risultare intenso.\nUna leggera angolazione abbassa la pressione, senza togliere attenzione.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Invece di stare esattamente faccia a faccia, mettiti leggermente ad angolo mentre continui ad ascoltare.\nIl momento può sembrare meno intenso e più naturale.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La leggera angolazione ha reso l'interazione più facile?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai ridotto la pressione senza perdere la connessione.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "7 Tips to Attract the Right People",
          url: "https://www.youtube.com/watch?v=ggibBdWkGro",
        },
      ],
    },
    {
      id: 2,
      title: "Elimina le barriere",
      description: "Mantieni più aperto lo spazio tra di voi.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Allontana il telefono o altri oggetti dal petto.",
            "Non incrociare le braccia.",
            "Tieni le mani visibili.",
            "Rilassa le spalle.",
            "Tieni aperta la parte davanti del corpo.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Oggetti e posizioni chiuse del corpo creano distanza.\nLo spazio aperto rende la tua presenza più calda.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Tenere il telefono vicino al petto può comunicare chiusura.\nAbbassarlo o metterlo via rende il tuo corpo più aperto.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "Il tuo corpo era più aperto dopo aver tolto la barriera?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai reso la tua presenza più aperta e avvicinabile.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Nonverbal Code: Proxemics",
          url: "https://www.youtube.com/watch?v=a-mZ7EDO_38",
        },
      ],
    },
    {
      id: 3,
      title: "Inclinati un po' in avanti",
      description: "Una leggera inclinazione in avanti mostra interesse.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Inclinati leggermente in avanti partendo dai fianchi.",
            "Tieni le spalle rilassate.",
            "Mantieni per qualche secondo mentre ascolti.",
            "Tieni il viso morbido.",
            "Torna a una posizione neutra e rilassata.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Una piccola inclinazione in avanti mostra attenzione.\nTroppa risulta intensa, ma un po' fa sentire l'altra persona ascoltata.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Quando una persona condivide qualcosa di importante, inclinati un po' verso di lei e ascolta.\nQuesto piccolo movimento può farle sentire la tua attenzione.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "L'inclinazione è stata naturale o troppo intensa?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai mostrato interesse senza forzarlo.",
          variant: "win",
        },
      ],
    },
    {
      id: 4,
      title: "Usa la distanza giusta",
      description: "Lascia lo spazio adatto al momento.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Parti da circa un braccio di distanza.",
            "Osserva il linguaggio del corpo dell'altra persona.",
            "Se si allontana, lascia più spazio.",
            "Se si avvicina, puoi restare o avvicinarti un po'.",
            "Tieni il corpo aperto e rilassato.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "La distanza cambia il livello di comfort.\nTroppo vicino mette a disagio, troppo lontano scollega. La distanza giusta aiuta le persone a rilassarsi.",
        },
        {
          type: "callout",
          title: "Esempio",
          text: "Se una persona fa un passo indietro o si allontana, lasciale più spazio.\nLa conversazione può diventare subito più rilassata.",
          variant: "insight",
        },
        {
          type: "callout",
          title: "Verifica",
          text: "La distanza era comoda per entrambi?",
          variant: "check",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          text: "Hai aiutato l'altra persona a sentirsi più a suo agio con te.",
          variant: "win",
        },
      ],
      videos: [
        {
          label: "Proxemics in Nonverbal Communication",
          url: "https://www.youtube.com/watch?v=z1Ak18pM3u0",
        },
      ],
    },
  ],
};
