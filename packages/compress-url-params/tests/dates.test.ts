// @ts-expect-error - bun:test types are not resolved in this context
import { expect, test } from "bun:test";

import { encodeDateTime, decodeDateTime } from "../src";

const end = new Date(4074, 11, 31, 23, 59).getTime();

const randomDateInclusive = (start: Date, end: Date) =>
  new Date(
    start.getTime() +
      Math.floor(Math.random() * (end.getTime() - start.getTime() + 1)),
  );
function generateRandomDates(count: number): Date[] {
  const dates: Date[] = [];
  for (let i = 0; i < count; i++) {
    const date = randomDateInclusive(new Date(0, 0, 1, 0, 0), new Date(end));
    dates.push(date);
  }
  return dates;
}

/* function toISOWithOffset(d: Date) {
  const pad = (n: number) => String(Math.abs(n)).padStart(2, "0");
  const off = -d.getTimezoneOffset();
  const sign = off >= 0 ? "+" : "-";
  return (
    d.getFullYear() +
    "-" +
    pad(d.getMonth() + 1) +
    "-" +
    pad(d.getDate()) +
    "T" +
    pad(d.getHours()) +
    ":" +
    pad(d.getMinutes()) +
    ":" +
    pad(d.getSeconds()) +
    sign +
    pad(Math.trunc(off / 60)) +
    ":" +
    pad(off % 60)
  );
} */

test(
  "should compress dates",
  () => {
    const dates = generateRandomDates(100_000);
    dates.forEach((d) => {
      const compressed = encodeDateTime(d);
      /* const formats = Object.entries({
        iso: d.toISOString().substring(0, 16).replace(/[-:]/g, ""),
        isoWithOffset: toISOWithOffset(d),
        timestamp: d.getTime() + "",
        compressed: compressed + "",
      });

      formats.sort((a, b) => a[1].length - b[1].length);

      console.log(
        formats
          .map(([key, value]) => `${key}: ${value} ${value.length}`)
          .join(", "),
      );
 */

      expect(compressed.length).toBe(6);

      const decompressed = decodeDateTime(compressed);
      expect(decompressed.getTime()).toBe(
        Math.floor(d.getTime() / 60000) * 60000,
      );
    });
  },
  {
    timeout: -1,
  },
);
