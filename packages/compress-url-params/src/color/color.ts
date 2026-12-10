import { ALPHABET } from "../constants";
import type { HSL, HSLResolution } from "../types";
import { hexToHSL, hslToHex } from "./color.utils";

export const CHAR_WIDTH_HEX = 3;
const defaultResolution: HSLResolution = {
  hue: 512,
  saturation: 64,
  lightness: 8,
};

function encodeHSL(
  { h, s, l }: HSL,
  resolution: HSLResolution = defaultResolution,
) {
  const { hue, saturation, lightness } = resolution;

  const qh = Math.round(((((h % 360) + 360) % 360) / 360) * (hue - 1));
  const qs = Math.round((s / 100) * (saturation - 1));
  const ql = Math.round((l / 100) * (lightness - 1));

  const index = qh * saturation * lightness + qs * lightness + ql;

  if (hue * saturation * lightness > 64 ** 3) {
    throw new Error("Resolution exceeds 3-character capacity");
  }

  return (
    ALPHABET[Math.floor(index / 4096) % 64]! +
    ALPHABET[Math.floor(index / 64) % 64] +
    ALPHABET[index % 64]
  );
}

function decodeHSL(value: string, resolution = defaultResolution) {
  if (value.length !== 3) {
    throw new Error("Invalid encoded color");
  }

  const { hue, saturation, lightness } = resolution;

  const index = value.split("").reduce((result, char) => {
    const digit = ALPHABET.indexOf(char);
    if (digit === -1) throw new Error("Invalid character");
    return result * 64 + digit;
  }, 0);

  const qh = Math.floor(index / (saturation * lightness));
  const qs = Math.floor(index / lightness) % saturation;
  const ql = index % lightness;

  if (qh >= hue) {
    throw new Error("Invalid encoded color for this resolution");
  }

  return {
    h: (qh * 360) / (hue - 1),
    s: (qs * 100) / (saturation - 1),
    l: (ql * 100) / (lightness - 1),
  };
}

export function compressHSL(hsl: HSL): string {
  return encodeHSL(hsl);
}

export function decompressHSL(value: string): HSL {
  return decodeHSL(value);
}

export function compressHexColor(color: string): string {
  const hsl = hexToHSL(color);

  return encodeHSL(hsl);
}

export function decompressHexColor(value: string): string {
  const hsl = decodeHSL(value);
  return "#" + hslToHex(hsl.h, hsl.s, hsl.l);
}
