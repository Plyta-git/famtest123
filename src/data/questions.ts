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
      { text: "KOLEJKA DO KASY", points: 20 },
    ]
  },
  {
    question: "Dlaczego obecność innych nas pobudza:",
    answers:[
      { text: "Ostrożność", points: 35 },
      { text: "Ocenianie przez innych", points: 35 },
      { text: "Rozproszenie", points: 30 },
    ]
  }
];
