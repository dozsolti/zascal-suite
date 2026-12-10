import { ALPHABET } from "../constants";

export function encodeNumber(
  value: number,
  config = { paddedLength: 0 },
): string {
  if (value < 0) throw new Error("Value must be non-negative: " + value);

  let remaining = value;
  let result = "";

  do {
    result = ALPHABET[remaining % 64]! + result;
    remaining = Math.floor(remaining / 64);
  } while (remaining > 0);

  return result.padStart(config.paddedLength, ALPHABET[0]);
}
export function decodeNumber(value: string): number {
  let result = 0;
  for (const char of value) {
    const digit = ALPHABET.indexOf(char);
    if (digit === -1) throw new Error("Invalid character");
    result = result * 64 + digit;
  }
  return result;
}

export function encodeSignedNumber(value: number): string {
  if (!Number.isSafeInteger(value)) {
    throw new Error("Value must be a safe integer: " + value);
  }

  const zigzag = value >= 0 ? value * 2 : -value * 2 - 1;

  return encodeNumber(zigzag);
}

export function decodeSignedNumber(value: string): number {
  const zigzag = decodeNumber(value);

  return zigzag % 2 === 0 ? zigzag / 2 : -(zigzag + 1) / 2;
}
