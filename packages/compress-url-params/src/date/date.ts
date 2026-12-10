import type { Time } from "../types";
import { ALPHABET } from "../constants";
import {
  compressSignedNumber,
  decompressSignedNumber,
  compressNumber,
  decompressNumber,
} from "../number/numbers";

export const CHAR_WIDTH_YEAR = 2;
export const CHAR_WIDTH_MONTH = 1;
export const CHAR_WIDTH_DAY = 1;
export const CHAR_WIDTH_TIME = 2;

export const CHAR_WIDTH_DATE =
  CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH + CHAR_WIDTH_DAY; // 4 = 2 + 1 + 1
export const CHAR_WIDTH_DATE_TIME = CHAR_WIDTH_DATE + CHAR_WIDTH_TIME; // 6 = 4 + 2

const OFFSET_YEAR = 2027;
const MAX_YEAR = OFFSET_YEAR + 32 ** CHAR_WIDTH_YEAR * CHAR_WIDTH_YEAR - 1; // 4074

export function compressYear(year: number): string {
  if (year < 0) throw new Error("Year cannot be negative");
  if (year > MAX_YEAR)
    throw new Error(
      `Year compression has a fixed width of ${CHAR_WIDTH_YEAR} characters. Maximum year allowed is ${MAX_YEAR}.`,
    );

  // To reduce size I offset the year by 2027. This will generate smaller encoded values for years close to 2027. 2027 +- 31, [1996, 2058] will generate 1-character encoded values.
  return compressSignedNumber(year - OFFSET_YEAR).padStart(
    CHAR_WIDTH_YEAR,
    ALPHABET[0],
  );
}

export function decompressYear(encoded: string): number {
  if (encoded.length != CHAR_WIDTH_YEAR)
    throw new Error(
      `Length mismatch for encoded year: ${encoded}, accepted length: ${CHAR_WIDTH_YEAR}`,
    );
  const decoded = decompressSignedNumber(encoded);
  return decoded + OFFSET_YEAR;
}

export function compressMonth(month: number): string {
  if (month < 0 || month > 11)
    throw new Error("Month must be between 0 and 11");
  const result = compressNumber(month);
  if (result.length != CHAR_WIDTH_MONTH)
    throw new Error(
      `Length mismatch for encoded month: ${result}, should be length: ${CHAR_WIDTH_MONTH}`,
    );
  return result;
}
export function decompressMonth(encoded: string): number {
  if (encoded.length != CHAR_WIDTH_MONTH)
    throw new Error(
      `Length mismatch for encoded month: ${encoded}, accepted length: ${CHAR_WIDTH_MONTH}`,
    );
  const decoded = decompressNumber(encoded);
  if (decoded < 0 || decoded > 11)
    throw new Error("Month must be between 0 and 11");
  return decoded;
}

export function compressDay(day: number): string {
  if (day < 1 || day > 31) throw new Error("Day must be between 1 and 31");
  const result = compressNumber(day);
  if (result.length != CHAR_WIDTH_DAY)
    throw new Error(
      `Length mismatch for encoded day: ${result}, should be length: ${CHAR_WIDTH_DAY}`,
    );
  return result;
}
export function decompressDay(encoded: string): number {
  if (encoded.length != CHAR_WIDTH_DAY)
    throw new Error(
      `Length mismatch for encoded day: ${encoded}, accepted length: ${CHAR_WIDTH_DAY}`,
    );
  const decoded = decompressNumber(encoded);
  if (decoded < 1 || decoded > 31)
    throw new Error("Day must be between 1 and 31");
  return decoded;
}

export function compressDate(date: Date): string {
  const year = compressYear(date.getFullYear());
  const month = compressMonth(date.getMonth());
  const day = compressDay(date.getDate());

  const result = year + month + day;
  if (result.length != CHAR_WIDTH_DATE)
    throw new Error(
      `Length mismatch for encoded date: ${result}, should length: ${CHAR_WIDTH_DATE}`,
    );
  return result;
}

export function decompressDate(encoded: string): Date {
  if (encoded.length != CHAR_WIDTH_DATE)
    throw new Error(
      `Length mismatch for encoded date: ${encoded}, accepted length: ${CHAR_WIDTH_DATE}`,
    );
  const year = decompressYear(encoded.slice(0, CHAR_WIDTH_YEAR));
  const month = decompressMonth(
    encoded.slice(CHAR_WIDTH_YEAR, CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH),
  );
  const day = decompressDay(encoded.slice(CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH));
  return new Date(year, month, day);
}

export function compressTime({ hours, minutes }: Time): string {
  if (hours < 0 || hours > 23) throw new Error("Invalid hours: " + hours);
  if (minutes < 0 || minutes > 59)
    throw new Error("Invalid minutes: " + minutes);
  const time = hours * 60 + minutes;
  return compressNumber(time).padStart(CHAR_WIDTH_TIME, ALPHABET[0]);
}
export function decompressTime(encoded: string): Time {
  if (encoded.length != CHAR_WIDTH_TIME)
    throw new Error(
      `Length mismatch for encoded time: ${encoded}, accepted length: ${CHAR_WIDTH_TIME}`,
    );
  const time = decompressNumber(encoded);
  const hours = Math.floor(time / 60);
  const minutes = time % 60;
  return { hours, minutes };
}

export function compressDateTime(date: Date, isUtc: boolean = true): string {
  const year = compressYear(date.getFullYear());
  const month = compressMonth(date.getMonth());
  const day = compressDay(date.getDate());
  const time = compressTime({
    hours: isUtc ? date.getUTCHours() : date.getHours(),
    minutes: isUtc ? date.getUTCMinutes() : date.getMinutes(),
  });

  const result = year + month + day + time;
  if (result.length != CHAR_WIDTH_DATE_TIME)
    throw new Error(
      `Length mismatch for encoded date-time: ${result}, should length: ${CHAR_WIDTH_DATE_TIME}`,
    );
  return result;
}
export function decompressDateTime(
  encoded: string,
  isUtc: boolean = true,
): Date {
  if (encoded.length != CHAR_WIDTH_DATE_TIME)
    throw new Error(
      `Length mismatch for encoded date-time: ${encoded}, accepted length: ${CHAR_WIDTH_DATE_TIME}`,
    );
  const year = decompressYear(encoded.slice(0, CHAR_WIDTH_YEAR));
  const month = decompressMonth(
    encoded.slice(CHAR_WIDTH_YEAR, CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH),
  );
  const day = decompressDay(
    encoded.slice(CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH, CHAR_WIDTH_DATE),
  );
  const time = decompressTime(encoded.slice(CHAR_WIDTH_DATE));
  const date = new Date(year, month, day, time.hours, time.minutes);
  if (isUtc) {
    date.setUTCHours(time.hours);
    date.setUTCMinutes(time.minutes);
  }
  return date;
}
