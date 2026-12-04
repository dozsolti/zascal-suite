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
  "#2e2e2e",
  "#868e96",
  "#fa5252",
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
  return {
    textColor: textColor(c),
    backgroundColor: c + "50",
    borderColor: c,
  };
};
