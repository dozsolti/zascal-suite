import ChristmasTreeIcon from "@/assets/images/icons/events-christmas-tree-128.webp";
import ChristmasStockingIcon from "@/assets/images/icons/events-christmas-stocking-256.webp";
import PartyHatIcon from "@/assets/images/icons/png/events-party-hat-128.png";
import PartyInvitationIcon from "@/assets/images/icons/png/events-party-invitation-128.png";
import PartyMaskIcon from "@/assets/images/icons/png/events-party-mask-128.png";
import PartyWhistleIcon from "@/assets/images/icons/png/events-party-whistle-128.png";
import { compressNumber } from "compress-url-params";

export const ICONS = [
  {
    label: "Christmas Tree",
    Icon: ChristmasTreeIcon,
  },
  {
    label: "Christmas Stocking",
    Icon: ChristmasStockingIcon,
  },
  {
    label: "Party Hat",
    Icon: PartyHatIcon,
  },
  {
    label: "Party Invitation",
    Icon: PartyInvitationIcon,
  },
  {
    label: "Party Mask",
    Icon: PartyMaskIcon,
  },
  {
    label: "Party Whistle",
    Icon: PartyWhistleIcon,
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

// console.log(ICONS_PATH_MAP);
