import { manageModel } from "manage-model";
import type { Countdown } from "./types";
import { remap } from "zascal-suite-ui";
import dayjs from "dayjs";
import { IS_PRODUCTION } from "../utils/constants";
import { COLOR_SWATCH, COUNTDOWN_DEFAULT_COLOR } from "@/utils/color";
import { type DateFormat, dateFormats } from "@/utils/date";
import { jsonToUrlBase64, urlBase64ToJson } from "@/utils/compress";

export const countdownModel = manageModel<Countdown>()(
  {
    templates: {
      default: {
        id: "default",
        name: "",
        description: "",
        createdAt: new Date(),
        startsAt: new Date(),
        endsAt: new Date(Date.now() + 24 * 60 * 60 * 1000), // 1 day from now
        color: COUNTDOWN_DEFAULT_COLOR,
        icon: "christmas-stocking",
      },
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
        to: (c: Countdown): string => {
          const obj = {
            c: c.color,
            n: c.name,
            i: c.icon,
            e: c.endsAt.getTime(),
            s: c.startsAt.getTime(),
          };

          return jsonToUrlBase64(obj);
        },
        from: (urlParam: string): Countdown | null => {
          try {
            const obj = urlBase64ToJson(urlParam);

            return {
              color: obj.c,
              name: obj.n,
              icon: obj.i,
              endsAt: new Date(Number(obj.e)),
              description: obj.d,
              startsAt: new Date(Number(obj.s)),
              createdAt: new Date(Number(obj.s)),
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
        const days = Math.round(dayjs(c.endsAt).diff(dayjs(), "day"));
        const hours = Math.round(
          dayjs(c.endsAt).diff(dayjs(), "hour") - days * 24,
        );

        const minutes = Math.round(
          dayjs(c.endsAt).diff(dayjs(), "minute") - hours * 60 - days * 24 * 60,
        );
        const seconds = Math.round(
          dayjs(c.endsAt).diff(dayjs(), "second") -
            minutes * 60 -
            hours * 3600 -
            days * 86400,
        );

        if (days <= 0) {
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
      createFormDefault: () => {
        return {
          name: "",
          description: "",
          icon: "",
          endsAt: countdownModel.templates.default.endsAt.toISOString(),
          color: COLOR_SWATCH[Math.floor(Math.random() * COLOR_SWATCH.length)],
        };
      },
      preview: (
        _c: Countdown | null,
        props: {
          name: string;
          description: string;
          endsAt: string;
          color: string;
          icon: string;
        } | null,
      ) => ({
        id: "temp",
        name: props?.name || "Countdown name",
        color: props?.color || COUNTDOWN_DEFAULT_COLOR,
        icon: props?.icon || "",
        endsAt: props?.endsAt ? new Date(props.endsAt) : new Date(),
        description: props?.description ?? "",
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
