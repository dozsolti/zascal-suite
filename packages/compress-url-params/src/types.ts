export type UrlParamType =
  | "color"
  | "year"
  | "month"
  | "day"
  | "time"
  | "date"
  | "datetime"
  | "exact2"
  | "text";

export type HSL = {
  h: number;
  s: number;
  l: number;
};
export type HSLResolution = {
  hue: number;
  saturation: number;
  lightness: number;
};

export type LatLng = { lat: number; lng: number };
export type Time = {
  hours: number;
  minutes: number;
};
