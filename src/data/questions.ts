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
    question: "Po czym poznasz, że zbiór ludzi to grupa niespołeczna, a nie społeczna?",
    answers:[
      { text: "BRAK INTERAKCJI", points: 40 },
      { text: "BRAK WSPÓLNEGO CELU", points: 25 },
      { text: "BRAK LIDERA", points: 15 },
      { text: "ANONIMOWOŚĆ", points: 10 },
      { text: "TYMCZASOWOŚĆ", points: 10 }
    ]
  },
  {
    question: "Jakie zjawisko psychologiczne może zajść, gdy znajdziemy się w grupie niespołecznej?",
    answers:[
      { text: "ROZPROSZENIE ODPOWIEDZIALNOŚCI", points: 35 },
      { text: "FACYLITACJA SPOŁECZNA", points: 25 },
      { text: "PRÓŻNIACTWO SPOŁECZNE", points: 20 },
      { text: "DEINDYWIDUACJA", points: 15 },
      { text: "LĘK PRZED OCENĄ", points: 5 }
    ]
  },
  {
    question: "Co najczęściej sprawia, że grupa niespołeczna zamienia się w grupę społeczną?",
    answers:[
      { text: "WYPADEK", points: 35 },
      { text: "WSPÓLNY WRÓG", points: 25 },
      { text: "AWARIA", points: 20 },
      { text: "KTOŚ ZAGADNIE", points: 15 },
      { text: "ZADANIE RATUNKOWE", points: 5 }
    ]
  },
  {
    question: "Co robimy, żeby uniknąć kontaktu wzrokowego w grupie niespołecznej?",
    answers:[
      { text: "PATRZYMY W TELEFON", points: 45 },
      { text: "PATRZYMY W PODŁOGĘ", points: 25 },
      { text: "CZYTAMY ULOTKI", points: 20 },
      { text: "PATRZYMY W SUFIT", points: 10 }
    ]
  },
  {
    question: "O co zapytasz obcą osobę stojącą obok ciebie w kolejce?",
    answers:[
      { text: "KTO JEST OSTATNI?", points: 45 },
      { text: "KTÓRA GODZINA?", points: 25 },
      { text: "DŁUGO PAN CZEKA?", points: 15 },
      { text: "CZY KASA OTWARTA?", points: 10 },
      { text: "CZY MOŻNA KARTĄ?", points: 5 }
    ]
  },
  {
    question: "Gdzie obecność grupy niespołecznej denerwuje nas najbardziej?",
    answers:[
      { text: "W AUTOBUSIE", points: 35 },
      { text: "W PRZYCHODNI", points: 25 },
      { text: "W URZĘDZIE", points: 20 },
      { text: "W KINIE", points: 15 },
      { text: "W KORKU ULICZNYM", points: 5 }
    ]
  }
];
