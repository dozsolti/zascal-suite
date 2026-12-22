import { create, type StateCreator } from "zustand";
import type { Mood } from "./types";

import { persist } from "zustand/middleware";
import storage from "./storage";

type StoreStates = {
  moodHistory: Mood[];
};

type StoreActions = {
  logMood: (mood: Mood) => void;
  deleteMood: (id: string) => void;
};

const store: StateCreator<StoreStates & StoreActions> = (set, get) => ({
  moodHistory: [],
  logMood: (mood) => set({ moodHistory: [mood, ...get().moodHistory] }),
  deleteMood: (id) =>
    set({ moodHistory: get().moodHistory.filter((m) => m.id !== id) }),
});

export const useMoodHistoryStore = create<StoreStates & StoreActions>()(
  persist(store, {
    name: "mood-tracker-storage",
    storage: {
      getItem: async (name) => {
        return storage.get(name);
      },
      setItem: async (name, value) => {
        await storage.set(name, value);
      },
      removeItem: async (name) => {
        await storage.del(name);
      },
    },

    version: 1,
  }),
);
