export const IS_PRODUCTION = window.location.hostname.includes("github");
export const SHARE_URL = IS_PRODUCTION
  ? "https://dozsolti.github.io/zascal-suite/countdown/share"
  : "http://localhost:5173/zascal-suite/countdown/share";
