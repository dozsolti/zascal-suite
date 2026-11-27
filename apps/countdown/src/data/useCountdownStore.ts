import { create } from "zustand";
import type { Countdown } from "./types";
import { countdownModel } from "./countdown.model";

type StoreStates = {
  countdowns: Countdown[];
  addCountdown: (c: Countdown) => void;
};

type StoreActions = {
  addCountdown: (c: Countdown) => void;
};

const defaultCountdowns: Countdown[] = Array.from({ length: 10 }, (_, i) =>
  countdownModel.inits.fromNumber(i),
);

defaultCountdowns.unshift(countdownModel.templates.nextYear);
defaultCountdowns.unshift(countdownModel.templates.newYear);
defaultCountdowns.unshift(countdownModel.templates.xmas);

export const useCountdownStore = create<StoreStates & StoreActions>((set) => ({
  countdowns: defaultCountdowns as Countdown[],
  addCountdown: (c: Countdown) =>
    set((state) => ({ countdowns: [...state.countdowns, c] })),
}));
