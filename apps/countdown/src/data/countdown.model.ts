import { manageModel } from "manage-model";
import type { Countdown } from "./types";
import { remap } from "zascal-suite-ui";
import dayjs from "dayjs";

type DateFormat = "short" | "long";
const dateFormats: Record<DateFormat, string> = {
  short: "DD MMM HH:mm",
  long: "MMMM D, YYYY",
};

export const countdownModel = manageModel<Countdown>()(
  {
    templates: {
      xmas: {
        id: "xmas",
        title: "Christmas",
        createdAt: new Date(),
        startsAt: new Date(),
        endsAt: new Date(2026, 11, 25),
      },
      newYear: {
        id: "new-year",
        title: "New Year",
        description: "Countdown to New Year",
        createdAt: new Date(),
        startsAt: new Date(2026, 0, 1, 0, 0, 0),
        endsAt: new Date(2026, 11, 31, 23, 59, 59),
      },
      nextYear: {
        id: "next-year",
        title: "Next Year",
        createdAt: new Date(),
        startsAt: new Date(),
        endsAt: new Date(2027, 11, 31),
      },
    },
    inits: {
      fromNumber: (n: number) => ({
        id: `${n}`,
        title: `Countdown ${n}`,
        createdAt: new Date(),
        startsAt: new Date(),
        endsAt: new Date(Date.now() + 1000 * 60 * 60),
      }),
    },
  },
  {
    to: {
      remainingTimesArray: (c) => {
        const days = dayjs(c.endsAt).diff(dayjs(), "day");
        const hours = dayjs(c.endsAt).diff(dayjs(), "hour") - days * 24;
        const minutes =
          dayjs(c.endsAt).diff(dayjs(), "minute") - hours * 60 - days * 24 * 60;
        const seconds =
          dayjs(c.endsAt).diff(dayjs(), "second") -
          minutes * 60 -
          hours * 3600 -
          days * 86400;

        if (days <= 0) {
          if (hours <= 0)
            return [
              { name: "minutes", value: minutes },
              { name: "seconds", value: seconds },
            ];

          return [
            { name: "days", value: days, removable: true },
            { name: "hours", value: hours, removable: true },
            { name: "minutes", value: minutes },
            { name: "seconds", value: seconds },
          ];
        }
        return [
          { name: "days", value: days, removable: true },
          { name: "hours", value: hours, removable: true },
          { name: "minutes", value: minutes },
          { name: "seconds", value: seconds },
        ];
      },
      percentage: (c) =>
        remap(
          new Date().getTime(),
          c.startsAt.getTime(),
          c.endsAt.getTime(),
          0,
          100,
        ),
      date: (c, f: DateFormat) => dayjs(c.endsAt).format(dateFormats[f]),
    },
  },
);
