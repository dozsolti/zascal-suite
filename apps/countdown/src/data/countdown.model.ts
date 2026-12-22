import { manageModel } from "manage-model";
import type { Countdown } from "./types";
import { remap } from "zascal-suite-ui";
import dayjs from "dayjs";
import { IS_PRODUCTION } from "../utils/constants";
import { COLOR_SWATCH, COUNTDOWN_DEFAULT_COLOR } from "@/utils/color";
import {
  type DateFormat,
  dateFormats,
  getTomorrow,
  remainingWorkDays,
} from "@/utils/date";
import { decodeUrlParams, encodeUrlParams } from "compress-url-params";

export const countdownModel = manageModel<Countdown>()(
  {
    templates: {
      xmas: {
        id: "xmas",
        name: "Christmas",
        createdAt: new Date(),
        startsAt: new Date(),
        color: COUNTDOWN_DEFAULT_COLOR,
        icon: "christmas-stocking",
        endsAt: new Date(2026, 11, 25),
      },
      newYear: {
        id: "new-year",
        name: "New Year",
        description: "Countdown to New Year",
        createdAt: new Date(),
        startsAt: new Date(2026, 0, 1, 0, 0, 0),
        color: COUNTDOWN_DEFAULT_COLOR,
        icon: "christmas-stocking",
        endsAt: new Date(2026, 11, 31, 23, 59, 59),
      },
      nextYear: {
        id: "next-year",
        name: "Next Year",
        createdAt: new Date(),
        startsAt: new Date(),
        color: COUNTDOWN_DEFAULT_COLOR,
        icon: "christmas-stocking",
        endsAt: new Date(2027, 11, 31),
      },
    },
    inits: {
      fromNumber: (n: number) => ({
        id: `${n}`,
        name: `Countdown ${n}`,
        createdAt: new Date(),
        startsAt: new Date(),
        color: COUNTDOWN_DEFAULT_COLOR,
        icon: "christmas-stocking",
        endsAt: new Date(Date.now() + 1000 * 60 * 60 * 24 * 7),
      }),
    },
  },
  {
    parse: {
      url: {
        to: (c: Countdown): string =>
          encodeUrlParams([
            { value: c.color, type: "color" },
            { value: c.endsAt, type: "datetime" }, // check why is a day behind
            { value: c.startsAt, type: "datetime" },
            { value: c.icon || "AA", type: "exact2" },
            { value: c.name, type: "text" },
          ]),
        from: (urlParam: string): Countdown | null => {
          try {
            const obj = decodeUrlParams(urlParam, [
              { name: "color", type: "color" },
              { name: "endsAt", type: "datetime" },
              { name: "startsAt", type: "datetime" },
              { name: "icon", type: "exact2" },
              { name: "name", type: "text" },
            ]);

            return {
              color: obj.color,
              name: obj.name,
              icon: obj.icon == "AA" ? undefined : obj.icon,
              endsAt: new Date(Number(obj.endsAt)),
              startsAt: new Date(Number(obj.startsAt)),
              createdAt: new Date(Number(obj.startsAt)),
              description: "",
              id: "none",
            };
          } catch {
            return null;
          }
        },
      },
    },
    to: {
      remainingTimesArray: (c) => {
        const now = dayjs();
        const end = dayjs(c.endsAt);
        const calendarDays = Math.round(end.diff(now, "day"));
        const hours = Math.round(end.diff(now, "hour") - calendarDays * 24);

        const minutes = Math.round(
          end.diff(now, "minute") - hours * 60 - calendarDays * 24 * 60,
        );
        const seconds = Math.round(
          end.diff(now, "second") -
            minutes * 60 -
            hours * 3600 -
            calendarDays * 86400,
        );

        const days = c.onlyWorkDays
          ? remainingWorkDays(now, end)
          : calendarDays;

        if (calendarDays <= 0) {
          if (hours <= 0)
            return [
              { name: "minutes", value: minutes },
              { name: "seconds", value: seconds },
            ];

          return [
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
      copyVariants: (c) => {
        const remaining = countdownModel.to.remainingTimesArray(c);
        return [
          {
            name: "Name: days, hours, minutes",
            value: `${c.name}: ${remaining.map((r) => `${r.value} ${r.name}`).join(", ")}`,
          },
        ];
      },
      createFormDefault: (overrides: Partial<Countdown> = {}) => {
        const emptyCountdown = {
          name: "",
          description: "",
          icon: "",
          time: "",
          endsAt: getTomorrow().toDate(),
          color: COLOR_SWATCH[Math.floor(Math.random() * COLOR_SWATCH.length)],
          onlyWorkDays: false,
        };

        return {
          ...emptyCountdown,
          ...overrides,
        };
      },
      preview: (
        _c: Countdown | null,
        props: {
          name: string;
          description: string;
          endsAt: Date;
          color: string;
          icon: string;
          onlyWorkDays?: boolean;
        } | null,
      ) => ({
        id: "temp",
        name: props?.name || "Countdown name",
        color: props?.color || COUNTDOWN_DEFAULT_COLOR,
        icon: props?.icon || "",
        endsAt: props?.endsAt ? new Date(props.endsAt) : new Date(),
        description: props?.description ?? "",
        onlyWorkDays: props?.onlyWorkDays ?? false,
        createdAt: new Date(),
        startsAt: new Date(),
      }),
    },
    is: {
      notFinished: (c: Countdown) => new Date() < c.endsAt,
    },
    validate: {
      forCreate: (c: Countdown) => {
        if (!c.name || c.name.length < 2) return false;
        if (!c.endsAt || c.endsAt <= new Date()) return false;
        return true;
      },
    },
    sort: {
      byEndDate: (a: Countdown, b: Countdown) => {
        const now = new Date();
        if (a.endsAt <= now && b.endsAt > now) return 1;
        if (a.endsAt > now && b.endsAt <= now) return -1;
        return a.endsAt.getTime() - b.endsAt.getTime();
      },
      byPinned: (a: Countdown, b: Countdown) => {
        if (a.pinned && !b.pinned) return -1;
        if (!a.pinned && b.pinned) return 1;
        return 0;
      },
      byFinished: (a: Countdown, b: Countdown) => {
        if (
          countdownModel.is.notFinished(a) &&
          !countdownModel.is.notFinished(b)
        )
          return 1;
        if (
          countdownModel.is.notFinished(b) &&
          !countdownModel.is.notFinished(a)
        )
          return -1;
        return 0;
      },
      byPinnedThenFinishedThenEndDate: (a: Countdown, b: Countdown) => {
        const pinnedComparison: number = countdownModel.sort.byPinned(a, b);
        if (pinnedComparison !== 0) return pinnedComparison;

        const finishedComparison: number = countdownModel.sort.byFinished(a, b);
        if (finishedComparison !== 0) return finishedComparison;

        const endDateComparison: number = countdownModel.sort.byEndDate(a, b);
        return endDateComparison;
      },
      shuffle: () => Math.random() - 0.5,
    },
  },
);

export const countdownsModel = manageModel<Countdown[]>()({
  inits: {
    default: () => {
      if (IS_PRODUCTION) return [];
      return [];
    },
  },
});
