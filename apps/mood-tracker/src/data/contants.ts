import type { MoodVariant } from "./types";
import { getIconPath } from "@/icons";

export const ALL_MOODS: Record<
  MoodVariant,
  {
    title: string;
    description?: string;
    imageIndex: number;
  }
> = {
  furious: {
    title: "Furious",
    imageIndex: 3,
    description: "Feeling furious and angry.",
  },
  sad: {
    title: "Sad",
    imageIndex: 2,
    description: "Feeling sad and down.",
  },
  neutral: {
    title: "Neutral",
    imageIndex: 4,
    description: "Feeling neutral and balanced.",
  },
  happy: {
    title: "Happy",
    imageIndex: 0,
    description: "Feeling happy and content.",
  },
  laugh: {
    title: "Laugh",
    imageIndex: 1,
    description: "Feeling great and laughing out loud.",
  },
};

export const ALL_MOOD_ARRAY = Object.entries(ALL_MOODS).map(([id, value]) => ({
  id: id as MoodVariant,
  ...value,
}));

export const getIconFromMood = (mood: MoodVariant) =>
  getIconPath(ALL_MOODS[mood].imageIndex);
