import {
  compressHexColor,
  decompressHexColor,
  CHAR_WIDTH_HEX,
} from "./color/color";
import {
  CHAR_WIDTH_DAY,
  CHAR_WIDTH_MONTH,
  CHAR_WIDTH_YEAR,
  CHAR_WIDTH_DATE,
  decompressYear,
  compressYear,
  decompressMonth,
  compressMonth,
  compressDay,
  decompressDay,
  compressDate,
  decompressDate,
  decompressTime,
  compressTime,
  CHAR_WIDTH_TIME,
  compressDateTime,
  decompressDateTime,
} from "./date/date";
import type { UrlParamType } from "./types";

const ENCODING_MAP: Record<
  UrlParamType,
  {
    width: number;
    encode: (value: any) => string;
    decode: (value: string) => any;
  }
> = {
  color: {
    width: CHAR_WIDTH_HEX,
    encode: compressHexColor,
    decode: decompressHexColor,
  },
  year: {
    width: CHAR_WIDTH_YEAR,
    encode: compressYear,
    decode: decompressYear,
  },
  month: {
    width: CHAR_WIDTH_MONTH,
    encode: compressMonth,
    decode: decompressMonth,
  },
  day: {
    width: CHAR_WIDTH_DAY,
    encode: compressDay,
    decode: decompressDay,
  },
  date: {
    width: CHAR_WIDTH_DATE,
    encode: compressDate,
    decode: decompressDate,
  },
  time: {
    width: CHAR_WIDTH_TIME,
    encode: compressTime,
    decode: decompressTime,
  },
  datetime: {
    width: CHAR_WIDTH_DATE + CHAR_WIDTH_TIME,
    encode: (value) => compressDateTime(value, true),
    decode: (value) => decompressDateTime(value, true),
  },
  exact2: {
    width: 2,
    encode: (x) => x,
    decode: (x) => x,
  },
  text: {
    width: -1,
    encode: (value: string) => encodeURIComponent(value),
    decode: (value: string) => decodeURIComponent(value),
  },
};

export function encodeUrlParams(
  arr: { value: any; type: UrlParamType }[],
): string {
  return arr
    .map(({ value, type }, index) => {
      if (type === "text" && index !== arr.length - 1) {
        throw new Error("Text type can only appear at the end of the array.");
      }
      return ENCODING_MAP[type].encode(value);
    })
    .join("");
}

export function decodeUrlParams(
  urlParam: string,
  types: { name: string; type: UrlParamType }[],
): Record<string, string> {
  const result: Record<string, string> = {};

  let paramStrIndex = 0;
  for (let i = 0; i < types.length; i++) {
    const { name, type } = types[i];
    if (type === "text" && i !== types.length - 1) {
      console.error(
        "Text type can only appear at the end of the array. URL parameter: " +
          urlParam +
          ", types: " +
          JSON.stringify(types),
      );
    }
    const { width, decode } = ENCODING_MAP[type];
    if (width === -1) {
      result[name] = decode(urlParam.slice(paramStrIndex));
      break;
    }
    result[name] = decode(urlParam.slice(paramStrIndex, paramStrIndex + width));
    paramStrIndex += width;
  }
  return result;
}
