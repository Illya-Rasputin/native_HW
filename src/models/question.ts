export type Answer = "yes" | "sometimes" | "no";

export type Question = {
  id: string;
  number: number;
  text: string;
};

export const ANSWER_OPTIONS: {
  value: Answer;
  label: string;
  points: number;
}[] = [
  { value: "yes", label: "Так", points: 1 },
  { value: "sometimes", label: "Іноді", points: 0.5 },
  { value: "no", label: "Ні", points: 0 },
];
