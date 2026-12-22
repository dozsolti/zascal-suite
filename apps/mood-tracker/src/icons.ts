import HappyIcon from "@/assets/icons/emotions-emojis-face-happy-128.png";
import LaughingIcon from "@/assets/icons/emotions-emojis-face-laughing-128.png";
import SadIcon from "@/assets/icons/emotions-emojis-face-sad-128.png";
import AngryIcon from "@/assets/icons/emotions-emojis-face-furious-128.png";
import NeutralIcon from "@/assets/icons/emotions-emojis-face-neutral-128.png";

import { compressNumber } from "compress-url-params";

export const ICONS = [
  {
    label: "Happy",
    Icon: HappyIcon,
  },
  {
    label: "Laughing",
    Icon: LaughingIcon,
  },
  {
    label: "Sad",
    Icon: SadIcon,
  },
  {
    label: "Angry",
    Icon: AngryIcon,
  },
  {
    label: "Neutral",
    Icon: NeutralIcon,
  },
].map(({ label, Icon }, index) => ({
  label,
  Icon,
  value: compressNumber(index + 1, { paddedLength: 2 }),
}));

export const ICONS_PATH_MAP: Record<(typeof ICONS)[number]["value"], string> =
  ICONS.reduce(
    (acc, { value, Icon }) => {
      acc[value] = Icon;
      return acc;
    },
    {} as Record<(typeof ICONS)[number]["value"], string>,
  );

export function getIconPath(n: number) {
  const value = compressNumber(n + 1, { paddedLength: 2 });
  return ICONS_PATH_MAP[value];
}
