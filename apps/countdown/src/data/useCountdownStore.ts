import { create, type StateCreator } from "zustand";
import type { Countdown } from "./types";
import { countdownsModel } from "./countdown.model";
import { persist } from "zustand/middleware";
import storage from "./storage";

type StoreStates = {
  countdowns: Countdown[];
  addCountdown: (c: Countdown) => void;
};

type StoreActions = {
  addCountdown: (c: Countdown) => void;
};

const store: StateCreator<StoreStates & StoreActions> = (set) => ({
  countdowns: countdownsModel.inits.default(),
  addCountdown: (c: Countdown) =>
    set((state) => ({ countdowns: [c, ...state.countdowns] })),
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
