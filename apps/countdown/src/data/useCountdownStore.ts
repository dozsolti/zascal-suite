import { create, type StateCreator } from "zustand";
import type { Countdown } from "./types";
import { countdownsModel } from "./countdown.model";
import { persist } from "zustand/middleware";
import storage from "./storage";

type StoreStates = {
  countdowns: Countdown[];
};

type StoreActions = {
  updateOrCreateCountdown: (c: Countdown) => void;
  getCountdownById: (id: string | undefined) => Countdown | undefined;
  setCountdownPinned: (id: string, pinned: boolean) => void;
  deleteCountdown: (id: string) => void;
  clearCountdowns: () => void;
};

const store: StateCreator<StoreStates & StoreActions> = (set, get) => ({
  countdowns: countdownsModel.inits.default(),

  updateOrCreateCountdown: (c: Countdown) =>
    set((state) => {
      const existingIndex = state.countdowns.findIndex((x) => x.id === c.id);
      if (existingIndex !== -1) {
        const newCountdowns = [...state.countdowns];
        newCountdowns[existingIndex] = c;
        return { countdowns: newCountdowns };
      }
      return { countdowns: [c, ...state.countdowns] };
    }),
  deleteCountdown: (id: string) =>
    set((state) => ({
      countdowns: state.countdowns.filter((c) => c.id !== id),
    })),
  setCountdownPinned: (id: string, pinned: boolean) =>
    set((state) => ({
      countdowns: state.countdowns.map((c) =>
        c.id === id ? { ...c, pinned } : c,
      ),
    })),
  getCountdownById: (id: string | undefined) =>
    id ? get().countdowns.find((c) => c.id === id) : undefined,
  clearCountdowns: () =>
    set(() => ({
      countdowns: [],
    })),
});

export const useCountdownStore = create<StoreStates & StoreActions>()(
  persist(store, {
    name: "countdown-storage",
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
