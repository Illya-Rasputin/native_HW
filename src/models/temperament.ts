export type TemperamentResult = {
  title: string;
  range: string;
  description: string;
};

const temperamentResults: TemperamentResult[] = [
  {
    title: "Інтроверт",
    range: "0–13 балів",
    description: "Ти занурений у себе.",
  },
  {
    title: "Флегматик-інтроверт",
    range: "14–27 балів",
    description: "Ти товариська людина, обернена до зовнішнього світу.",
  },
  {
    title: "Холерик-інтроверт",
    range: "28–40 балів",
    description: "Ти спілкуєшся, коли це потрібно.",
  },
  {
    title: "Меланхолік-інтроверт",
    range: "41–55 балів",
    description: "Ти належиш до меланхолічного типу інтроверта.",
  },
];

export function getTemperamentResult(score: number): TemperamentResult {
  if (score < 14) return temperamentResults[0];
  if (score < 28) return temperamentResults[1];
  if (score < 41) return temperamentResults[2];
  return temperamentResults[3];
}
