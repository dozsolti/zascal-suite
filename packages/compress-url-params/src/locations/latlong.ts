import type { LatLng } from "../types";
import { decompressNumber, compressNumber } from "../number/numbers";

// street-level location, around 10m error margin
const COORDINATE_BITS = 21;
const COORDINATE_MAX = (1 << COORDINATE_BITS) - 1;
const COORDINATE_BASE = COORDINATE_MAX + 1;

const isValid = ({ lat, lng }: LatLng) =>
  lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;

export function compressCoordinates({ lat, lng }: LatLng): string {
  if (!isValid({ lat, lng })) throw new Error("Invalid coordinates");

  const qLat = Math.round(((lat + 90) / 180) * COORDINATE_MAX);

  const qLng = Math.round(((lng + 180) / 360) * COORDINATE_MAX);

  const index = qLat * COORDINATE_BASE + qLng;

  return compressNumber(index, { paddedLength: 7 });
}

export function decompressCoordinates(value: string): LatLng {
  if (value.length !== 7) throw new Error("Invalid encoded coordinates");

  const index = decompressNumber(value);

  if (index >= COORDINATE_BASE ** 2)
    throw new Error("Invalid encoded coordinates");

  const qLat = Math.floor(index / COORDINATE_BASE);
  const qLng = index % COORDINATE_BASE;

  return {
    lat: Number(((qLat / COORDINATE_MAX) * 180 - 90).toFixed(4)),
    lng: Number(((qLng / COORDINATE_MAX) * 360 - 180).toFixed(4)),
  };
}
