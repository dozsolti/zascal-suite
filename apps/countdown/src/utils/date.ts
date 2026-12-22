import dayjs, { type Dayjs } from "dayjs";

export type DateFormat = "short" | "long";
export const dateFormats: Record<DateFormat, string> = {
  short: "DD MMM HH:mm",
  long: "MMMM D, YYYY",
};

export const getToday = (): Dayjs =>
  dayjs(new Date().toISOString().substring(0, 10));

export const getTomorrow = (): Dayjs => getToday().add(1, "day");

export function remainingWorkDays( // TODO:
  from: Dayjs,
  to: Dayjs,
  holidays: string[] = [], // "YYYY-MM-DD"
): number {
  const holidaySet = new Set(holidays);
  let count = 0;

  for (
    let d = from.startOf("day");
    !d.isAfter(to, "day");
    d = d.add(1, "day")
  ) {
    const isWeekend = d.day() === 0 || d.day() === 6; // Sun = 0, Sat = 6
    if (!isWeekend && !holidaySet.has(d.format("YYYY-MM-DD"))) count++;
  }

  return count;
}
