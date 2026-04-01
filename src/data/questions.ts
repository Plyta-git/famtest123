export interface Answer {
  text: string;
  points: number;
}

export interface Question {
  question: string;
  answers: Answer[];
}

export const questions: Question[] = [
  {
    question: "Najpopularniejszy przykład grupy niespołecznej z życia codziennego:",
    answers:[
      { text: "WIDZOWIE W KINIE", points: 35 },
      { text: "PASAŻEROWIE W WINDZIE", points: 25 },
      { text: "LUDZIE NA PRZYSTANKU", points: 20 },
      { text: "KOLEJKA DO KASY", points: 20 }
    ]
  },
  {
    question: "Dlaczego obecność innych nas pobudza:",
    answers:[
      { text: "OSTROŻNOŚĆ", points: 35 },
      { text: "OCENIANIE PRZEZ INNYCH", points: 35 },
      { text: "ROZPROSZENIE", points: 30 }
    ]
  },
  {
    question: "Największe niebezpieczeństwa w grupie niespołecznej (tłumie):",
    answers:[
      { text: "ROZPROSZENIE ODPOWIEDZIALNOŚCI", points: 35 },
      { text: "OWCZY PĘD I PANIKA", points: 30 },
      { text: "POCZUCIE ANONIMOWOŚCI", points: 20 },
      { text: "PRÓŻNIACTWO SPOŁECZNE", points: 15 }
    ]
  }
]
