export type MoodVariant = "furious" | "sad" | "neutral" | "happy" | "laugh";

export type Mood = {
  id: string;
  title: string;
  description?: string;
  value: MoodVariant;
  date: Date;
  createdAt: Date;
  //   links?: string[];
  //   images?: string[];
};
