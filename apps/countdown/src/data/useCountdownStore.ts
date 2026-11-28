import { create, type StateCreator } from "zustand";
import type { Countdown } from "./types";
import { countdownModel } from "./countdown.model";
import { persist } from "zustand/middleware";

// import { del, get, set } from "idb-keyval";
const get = async (name: string) => localStorage.getItem(name);
const set = async (name: string, value: string) =>
  localStorage.setItem(name, value);
const del = async (name: string) => localStorage.removeItem(name);

import { JSONExtended } from "zascal-suite-ui";

type StoreStates = {
  countdowns: Countdown[];
  addCountdown: (c: Countdown) => void;
};

type StoreActions = {
  addCountdown: (c: Countdown) => void;
};

const defaultCountdowns: Countdown[] = [];

// defaultCountdowns.unshift(countdownModel.templates.nextYear);
defaultCountdowns.unshift(countdownModel.templates.newYear);
defaultCountdowns.unshift(countdownModel.templates.xmas);

const store: StateCreator<StoreStates & StoreActions> = (set) => ({
  countdowns: defaultCountdowns as Countdown[],
  addCountdown: (c: Countdown) =>
    set((state) => ({ countdowns: [c, ...state.countdowns] })),
});

export const useCountdownStore = create<StoreStates & StoreActions>()(
  persist(store, {
    name: "countdown-storage",
    storage: {
      getItem: async (name) => {
        const item = (await get(name)) || null;
        return item
          ? Promise.resolve(JSONExtended.parse(item))
          : Promise.resolve(null);
      },
      setItem: async (name, value) => {
        await set(name, JSONExtended.stringify(value));
        return Promise.resolve();
      },
      removeItem: async (name) => {
        await del(name);
        return Promise.resolve();
      },
    },

    version: 1,
  }),
);
