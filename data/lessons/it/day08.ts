import { Lesson } from "../types";

/*
  Italian translation of day08. Faithful 1:1 of the English source (same
  structure, same block/step counts). Decks live in data/{flashcards,quizzes,
  habits}/it; video labels stay in English (titles of the actual videos).
*/
export const day08: Lesson = {
  id: 8,
  day: 8,
  title: "Ascolta per capire",
  description:
    "Ascolta fino in fondo, rifletti in modo semplice e fai una domanda aperta.",
  estimatedDurationMinutes: 15,

  skillName: "Ascolto profondo",
  identityFrame:
    "Una persona che ascolta così bene che gli altri si sentono capiti.",

  content: "",

  identityShift:
    "Stai diventando una persona che fa sentire capiti gli altri.\nNon corri a rispondere.\nResti con chi parla.\nL'attenzione calma crea connessione.",

  reflectionPrompts: [
    "Quando qualcuno si è rilassato perché ho ascoltato fino in fondo?",
    "Quando ho avuto voglia di interrompere?",
    "Quale domanda aperta ha creato una conversazione più profonda?",
    "Domani, dove userò rifletti, poi chiedi?",
  ],

  videos: [
    {
      label: "Barriers to Effective Listening Skills Top 6",
      url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
    },
    {
      label: "Active Listening Skills",
      url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
    },
    {
      label: "5 Ways to Listen Better [TED]",
      url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
    },
    {
      label: "The Art of Listening",
      url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
    },
  ],

  introBlocks: [
    {
      type: "paragraph",
      title: "Inizia da qui",
      text: "L'ascolto trasforma la presenza in connessione.\nHai allenato la calma nel corpo, nel viso, nella voce e nello spazio. Ora usi quella calma per ascoltare davvero.\nIl carisma spesso inizia dall'ascoltare bene, non dal parlare bene.",
    },
    {
      type: "paragraph",
      title: "Il problema",
      text: "La maggior parte delle persone ascolta mentre prepara cosa dire dopo.\nInterrompono, corrono a dare soluzioni o riportano il discorso su di sé. L'altra persona sente le tue parole, ma non si sente capita.",
    },
    {
      type: "paragraph",
      title: "L'intuizione",
      text: "Ascoltare davvero significa restare con chi parla prima di rispondere.\nPausa. Rifletti ciò che hai sentito. Poi fai una domanda aperta.\nQuando le persone si sentono ascoltate, si rilassano e si fidano di più.",
    },
  ],

  steps: [
    {
      id: 1,
      title: "Rifletti, poi chiedi",
      description:
        "Lascia finire, rifletti una volta, poi fai una domanda aperta.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Lascia che finisca di parlare.",
            "Aspetta con calma 1-2 secondi.",
            "Rifletti in una frase ciò che hai sentito.",
            "Fai una domanda aperta.",
            "Tieni l'attenzione sull'altra persona.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Se la tua mente è piena della tua risposta, ti perdi ciò che l'altra persona intende.\nRiflettere mostra che l'hai ascoltata.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Un'amica dice: il lavoro è stato stressante.\nTu dici: sembra che le cose si siano fatte pesanti in fretta.\nPoi chiedi: quale parte è la più dura in questo momento?",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Hai riflettuto prima di dare il tuo punto di vista?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Hai mostrato attenzione calma. Le persone si sentono capite quando resti con loro.",
        },
      ],
      videos: [
        {
          label: "Barriers to Effective Listening Skills Top 6",
          url: "https://www.youtube.com/watch?v=sSKAKD8H_7E",
        },
      ],
    },
    {
      id: 2,
      title: "Mostra l'ascolto con il corpo",
      description: "Usa il corpo per mostrare attenzione calma.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Girati verso la persona con le spalle rilassate.",
            "Mantieni il contatto visivo per 3-4 secondi.",
            "Stacca lo sguardo un attimo, poi torna.",
            "Annuisci una volta o di': capisco.",
            "Fai una pausa di un respiro prima di rispondere.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Il tuo corpo mostra attenzione prima delle tue parole.\nQuando il corpo è calmo, le tue parole sembrano più sincere.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Resti in quiete, annuisci una volta e lasci finire.\nPoi rifletti con calma.\nLa tua attenzione diventa più facile da credere.",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Il tuo corpo mostrava attenzione calma mentre l'altra persona parlava?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Il tuo corpo calmo aiuta l'altra persona a sentirsi libera di continuare.",
        },
      ],
      videos: [
        {
          label: "Active Listening Skills",
          url: "https://www.youtube.com/watch?v=7wUCyjiyXdg",
        },
      ],
    },
    {
      id: 3,
      title: "Rifletti fatti ed emozioni",
      description: "Mostra di capire sia la situazione sia l'emozione.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Ripeti un fatto con parole tue.",
            "Nomina una possibile emozione.",
            "Verifica di aver capito bene.",
            "Fai una domanda aperta.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "I fatti mostrano che capisci cosa è successo. Le emozioni mostrano che capisci la persona.\nLe persone si sentono più capite quando rifletti entrambi.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Un collega dice: il cliente ha aggiunto nuove richieste.\nTu dici: quindi il lavoro è aumentato all'ultimo. Sembra stressante. Ho capito bene?\nPoi chiedi: cosa è più difficile adesso?",
        },
        {
          type: "callout",
          title: "Verifica",
          variant: "check",
          text: "Hai riflettuto sia la situazione sia l'emozione?",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Hai mostrato comprensione vera, non solo attenzione di cortesia.",
        },
      ],
      videos: [
        {
          label: "5 Ways to Listen Better [TED]",
          url: "https://www.youtube.com/watch?v=cSohjlYQI2A",
        },
      ],
    },
    {
      id: 4,
      title: "Non correre a dare soluzioni",
      description: "Resta con la sua storia prima di dare consigli.",
      content: "",
      structuredContent: [
        {
          type: "numbered",
          title: "Fai questo ora",
          items: [
            "Rifletti una volta.",
            "Fai una domanda aperta.",
            "Non interrompere.",
            "Non spostare il discorso sulla tua storia.",
            "Non dare consigli, a meno che non te li chiedano.",
          ],
        },
        {
          type: "paragraph",
          title: "Perché funziona",
          text: "Un consiglio può essere utile, ma dato troppo presto sembra liquidare la persona.\nA volte le persone hanno bisogno di comprensione prima delle soluzioni.",
        },
        {
          type: "callout",
          title: "Verifica dei confini",
          variant: "check",
          text: "Puoi ascoltare in profondità senza prenderti la responsabilità di risolvere tutto.",
        },
        {
          type: "callout",
          title: "Esempio",
          variant: "insight",
          text: "Un collega si sfoga.\nTu rifletti, fai una domanda e riassumi il punto principale.\nSi sente una persona sostenuta, non corretta.",
        },
        {
          type: "callout",
          title: "Piccola vittoria",
          variant: "win",
          text: "Le persone ti affidano i loro pensieri veri.",
        },
      ],
      videos: [
        {
          label: "The Art of Listening",
          url: "https://www.youtube.com/watch?v=qpnNsSyDw-g",
        },
      ],
    },
  ],
};
