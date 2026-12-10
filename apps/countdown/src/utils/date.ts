import dayjs, { type Dayjs } from "dayjs";

export type DateFormat = "short" | "long";
export const dateFormats: Record<DateFormat, string> = {
  short: "DD MMM HH:mm",
  long: "MMMM D, YYYY",
};

export const getToday = (): Dayjs =>
  dayjs(new Date().toISOString().substring(0, 10));

export const getTomorrow = (): Dayjs => getToday().add(1, "day");
