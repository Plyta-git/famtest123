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
    question: "Podaj najpopularniejszy przykład grupy niespołecznej z życia codziennego:",
    answers:[
      { text: "PASAŻEROWIE W WINDZIE", points: 35 },
      { text: "LUDZIE NA PRZYSTANKU", points: 25 },
      { text: "WIDZOWIE W KINIE", points: 20 },
      { text: "KOLEJKA DO KASY", points: 15 },
      { text: "PRZECHODNIE NA ULICY", points: 5 }
    ]
  },
  {
    question: "NEGATYWNE SKUTKI (Zagrożenia płynące z obecności innych):",
    answers:[
      { text: "Spadek wydajności i paraliż w zadaniach trudnych", points: 35 },
      { text: "Efekt widza / Rozproszenie odpowiedzialnościY", points: 35 },
      { text: "Próżniactwo społeczne / Efekt Ringelmanna", points: 20 },
      { text: "Negatywna deindywiduacja", points: 10 },
    ]
  }
];
