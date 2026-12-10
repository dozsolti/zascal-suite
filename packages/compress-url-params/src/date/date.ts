import type { Time } from "../types";
import { ALPHABET } from "../constants";
import {
  encodeSignedNumber,
  decodeSignedNumber,
  encodeNumber,
  decodeNumber,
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

export function encodeYear(year: number): string {
  if (year < 0) throw new Error("Year cannot be negative");
  if (year > MAX_YEAR)
    throw new Error(
      `Year compression has a fixed width of ${CHAR_WIDTH_YEAR} characters. Maximum year allowed is ${MAX_YEAR}.`,
    );

  // To reduce size I offset the year by 2027. This will generate smaller encoded values for years close to 2027. 2027 +- 31, [1996, 2058] will generate 1-character encoded values.
  return encodeSignedNumber(year - OFFSET_YEAR).padStart(
    CHAR_WIDTH_YEAR,
    ALPHABET[0],
  );
}

export function decodeYear(encoded: string): number {
  if (encoded.length != CHAR_WIDTH_YEAR)
    throw new Error(
      `Length mismatch for encoded year: ${encoded}, accepted length: ${CHAR_WIDTH_YEAR}`,
    );
  const decoded = decodeSignedNumber(encoded);
  return decoded + OFFSET_YEAR;
}

export function encodeMonth(month: number): string {
  if (month < 0 || month > 11)
    throw new Error("Month must be between 0 and 11");
  const result = encodeNumber(month);
  if (result.length != CHAR_WIDTH_MONTH)
    throw new Error(
      `Length mismatch for encoded month: ${result}, should be length: ${CHAR_WIDTH_MONTH}`,
    );
  return result;
}
export function decodeMonth(encoded: string): number {
  if (encoded.length != CHAR_WIDTH_MONTH)
    throw new Error(
      `Length mismatch for encoded month: ${encoded}, accepted length: ${CHAR_WIDTH_MONTH}`,
    );
  const decoded = decodeNumber(encoded);
  if (decoded < 0 || decoded > 11)
    throw new Error("Month must be between 0 and 11");
  return decoded;
}

export function encodeDay(day: number): string {
  if (day < 1 || day > 31) throw new Error("Day must be between 1 and 31");
  const result = encodeNumber(day);
  if (result.length != CHAR_WIDTH_DAY)
    throw new Error(
      `Length mismatch for encoded day: ${result}, should be length: ${CHAR_WIDTH_DAY}`,
    );
  return result;
}
export function decodeDay(encoded: string): number {
  if (encoded.length != CHAR_WIDTH_DAY)
    throw new Error(
      `Length mismatch for encoded day: ${encoded}, accepted length: ${CHAR_WIDTH_DAY}`,
    );
  const decoded = decodeNumber(encoded);
  if (decoded < 1 || decoded > 31)
    throw new Error("Day must be between 1 and 31");
  return decoded;
}

export function encodeDate(date: Date): string {
  const year = encodeYear(date.getFullYear());
  const month = encodeMonth(date.getMonth());
  const day = encodeDay(date.getDate());

  const result = year + month + day;
  if (result.length != CHAR_WIDTH_DATE)
    throw new Error(
      `Length mismatch for encoded date: ${result}, should length: ${CHAR_WIDTH_DATE}`,
    );
  return result;
}

export function decodeDate(encoded: string): Date {
  if (encoded.length != CHAR_WIDTH_DATE)
    throw new Error(
      `Length mismatch for encoded date: ${encoded}, accepted length: ${CHAR_WIDTH_DATE}`,
    );
  const year = decodeYear(encoded.slice(0, CHAR_WIDTH_YEAR));
  const month = decodeMonth(
    encoded.slice(CHAR_WIDTH_YEAR, CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH),
  );
  const day = decodeDay(encoded.slice(CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH));
  return new Date(year, month, day);
}

export function encodeTime({ hours, minutes }: Time): string {
  if (hours < 0 || hours > 23) throw new Error("Invalid hours: " + hours);
  if (minutes < 0 || minutes > 59)
    throw new Error("Invalid minutes: " + minutes);
  const time = hours * 60 + minutes;
  return encodeNumber(time).padStart(CHAR_WIDTH_TIME, ALPHABET[0]);
}
export function decodeTime(encoded: string): Time {
  if (encoded.length != CHAR_WIDTH_TIME)
    throw new Error(
      `Length mismatch for encoded time: ${encoded}, accepted length: ${CHAR_WIDTH_TIME}`,
    );
  const time = decodeNumber(encoded);
  const hours = Math.floor(time / 60);
  const minutes = time % 60;
  return { hours, minutes };
}

export function encodeDateTime(date: Date, isUtc: boolean = true): string {
  const year = encodeYear(date.getFullYear());
  const month = encodeMonth(date.getMonth());
  const day = encodeDay(date.getDate());
  const time = encodeTime({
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
export function decodeDateTime(encoded: string, isUtc: boolean = true): Date {
  if (encoded.length != CHAR_WIDTH_DATE_TIME)
    throw new Error(
      `Length mismatch for encoded date-time: ${encoded}, accepted length: ${CHAR_WIDTH_DATE_TIME}`,
    );
  const year = decodeYear(encoded.slice(0, CHAR_WIDTH_YEAR));
  const month = decodeMonth(
    encoded.slice(CHAR_WIDTH_YEAR, CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH),
  );
  const day = decodeDay(
    encoded.slice(CHAR_WIDTH_YEAR + CHAR_WIDTH_MONTH, CHAR_WIDTH_DATE),
  );
  const time = decodeTime(encoded.slice(CHAR_WIDTH_DATE));
  const date = new Date(year, month, day, time.hours, time.minutes);
  if (isUtc) {
    date.setUTCHours(time.hours);
    date.setUTCMinutes(time.minutes);
  }
  return date;
}
