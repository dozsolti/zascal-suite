type HapticType = "tap" | "toggle" | "success" | "error";

const patterns: Record<HapticType, number | number[]> = {
  tap: 10,
  toggle: 25,
  success: [20, 40, 20],
  error: [50, 100, 50],
};

export function doHaptic(type: HapticType) {
  if ("vibrate" in navigator && typeof navigator.vibrate === "function") {
    navigator.vibrate(patterns[type]);
  }
}
