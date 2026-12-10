// @ts-expect-error - bun:test types are not resolved in this context
import { expect, test } from "bun:test";
import {
  encodeNumber,
  decodeNumber,
  encodeSignedNumber,
  decodeSignedNumber,
} from "../src";

function generateRandomPositiveNumbers(count: number): number[] {
  return Array.from({ length: count }, () =>
    Math.floor(Math.random() * Number.MAX_SAFE_INTEGER),
  );
}
function generateRandomNegativeNumbers(count: number): number[] {
  return Array.from(
    { length: count },
    () => -Math.floor(Math.random() * 1_000_000) || -1,
  );
}

test(
  "should generate random positive numbers",
  () => {
    const numbers = generateRandomPositiveNumbers(100);
    numbers.forEach((number) => {
      const encoded = encodeNumber(number);
      expect(typeof encoded).toBe("string");
      expect(encoded.length).toBeLessThanOrEqual(number.toString().length);
      const decoded = decodeNumber(encoded);
      expect(decoded).toBe(number);
    });
  },
  {
    timeout: -1,
  },
);

test("should encode and decode zero correctly", () => {
  const number = 0;
  const encoded = encodeNumber(number);
  expect(typeof encoded).toBe("string");
  const decoded = decodeNumber(encoded);
  expect(decoded).toBe(number);
});

test("should encode and decode negative numbers correctly", () => {
  const numbers = generateRandomNegativeNumbers(100);
  numbers.forEach((number) => {
    const encoded = encodeSignedNumber(number);
    expect(typeof encoded).toBe("string");
    expect(encoded.length).toBeLessThanOrEqual(number.toString().length);
    const decoded = decodeSignedNumber(encoded);

    expect(decoded).toBe(number);
  });
});

test("should encode and decode large numbers correctly", () => {
  const numbers = Array.from({ length: 100 }, () =>
    Math.floor(Math.random() * Number.MAX_SAFE_INTEGER),
  );
  numbers.forEach((number) => {
    const encoded = encodeNumber(number);
    expect(typeof encoded).toBe("string");
    expect(encoded.length).toBeLessThanOrEqual(number.toString().length);
    const decoded = decodeNumber(encoded);
    expect(decoded).toBe(number);
  });
});
