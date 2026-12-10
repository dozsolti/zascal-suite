// @ts-expect-error - bun:test types are not resolved in this context
import { expect, test } from "bun:test";

import { encodeCoordinates, decodeCoordinates, LatLng } from "../src";

const randomLatLng = (): LatLng => ({
  lat: Math.random() * 180 - 90,
  lng: Math.random() * 360 - 180,
});

function generateLatLngs(count: number): LatLng[] {
  return Array.from({ length: count }, randomLatLng);
}

test(
  "should compress all lat/lng coordinates",
  () => {
    const latLngs = generateLatLngs(256);
    latLngs.forEach((latLng) => {
      const compressed = encodeCoordinates(latLng);
      expect(typeof compressed).toBe("string");
      expect(compressed.length).toBe(7);
      const decompressed = decodeCoordinates(compressed);
      expect(decompressed.lat).toBeCloseTo(latLng.lat, 3.5);
      expect(decompressed.lng).toBeCloseTo(latLng.lng, 3.5);
    });
  },
  {
    timeout: -1,
  },
);
