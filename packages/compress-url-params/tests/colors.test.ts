// @ts-expect-error - bun:test types are not resolved in this context
import { expect, test } from "bun:test";

import { compressHexColor } from "../src";

function generateColors(count: number): string[] {
  const colors: string[] = [];
  for (let i = 0; i < count; i++) {
    const color = Math.floor(0x000000 + i)
      .toString(16)
      .padStart(6, "0");
    colors.push(color);
  }
  return colors;
}

test(
  "should compress all hex colors",
  () => {
    const colors = generateColors(256 ** 3);
    colors.forEach((color) => {
      const compressed = compressHexColor(color);
      expect(typeof compressed).toBe("string");
      expect(compressed.length).toBe(3);
    });
  },
  {
    timeout: -1,
  },
);
