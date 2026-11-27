export const clamp = (x: number, min: number, max: number) =>
  Math.min(Math.max(x, min), max);

export const remap = (
  x: number,
  fromOld: number,
  toOld: number,
  fromNew: number,
  toNew: number,
) => ((x - fromOld) / (toOld - fromOld)) * (toNew - fromNew) + fromNew;
