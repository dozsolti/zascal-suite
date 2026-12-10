import { compressHexColor, decompressHexColor } from "compress-url-params";

export const COUNTDOWN_DEFAULT_COLOR = "#2e2e2e";

const textColor = (hex: string = COUNTDOWN_DEFAULT_COLOR) =>
  (([r, g, b]) =>
    (r * 299 + g * 587 + b * 114) / 1000 >= 158 ? "#000" : "#fff")(
    hex
      .replace("#", "")
      .match(/../g)!
      .map((h) => parseInt(h, 16)),
  );

export const COLOR_SWATCH = [
  "#868e96",
  "#b32525",
  "#e64980",
  "#be4bdb",
  "#7950f2",
  "#4c6ef5",
  "#228be6",
  "#15aabf",
  "#12b886",
  "#40c057",
  "#82c91e",
  "#fab005",
  "#fd7e14",
];

export const colorToStyles = (c: string) => {
  c = decompressHexColor(compressHexColor(c));
  const hsl = hexToHsl(c);

  return {
    textColor: textColor(c),
    backgroundColor: hslToCss({ ...hsl, l: 30 }),
    borderColor: c,
  };
};

export const hexToHsl = (hex: string = COUNTDOWN_DEFAULT_COLOR) => {
  const [r, g, b] = hex
    .replace("#", "")
    .match(/../g)!
    .map((h) => parseInt(h, 16) / 255);

  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;

  let h = 0;
  let s = 0;

  if (max !== min) {
    const d = max - min;
    s = l > 0.5 ? d / (2 - max - min) : d / (max + min);

    switch (max) {
      case r:
        h = (g - b) / d + (g < b ? 6 : 0);
        break;
      case g:
        h = (b - r) / d + 2;
        break;
      case b:
        h = (r - g) / d + 4;
        break;
    }

    h *= 60;
  }

  return {
    h: Math.round(h),
    s: Math.round(s * 100),
    l: Math.round(l * 100),
  };
};

const hslToCss = (hsl: { h: number; s: number; l: number }) =>
  `hsl(${hsl.h}, ${hsl.s}%, ${hsl.l}%)`;
