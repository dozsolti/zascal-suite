import ChristmasTreeIcon from "@/assets/images/icons/events-christmas-tree-128.webp";
import ChristmasStockingIcon from "@/assets/images/icons/events-christmas-stocking-256.webp";
import PartyHatIcon from "@/assets/images/icons/png/events-party-hat-128.png";
import PartyInvitationIcon from "@/assets/images/icons/png/events-party-invitation-128.png";
import PartyMaskIcon from "@/assets/images/icons/png/events-party-mask-128.png";
import PartyWhistleIcon from "@/assets/images/icons/png/events-party-whistle-128.png";

export const ICONS = [
  {
    value: "christmas-tree",
    label: "Christmas Tree",
  },
  {
    value: "christmas-stocking",
    label: "Christmas Stocking",
  },
  {
    value: "events-party-hat",
    label: "Party Hat",
  },
  {
    value: "events-party-invitation",
    label: "Party Invitation",
  },
  {
    value: "events-party-mask",
    label: "Party Mask",
  },
  {
    value: "events-party-whistle",
    label: "Party Whistle",
  },
];
export const ICONS_PATH_MAP: Record<(typeof ICONS)[number]["value"], string> = {
  "christmas-tree": ChristmasTreeIcon,
  "christmas-stocking": ChristmasStockingIcon,
  "events-party-hat": PartyHatIcon,
  "events-party-invitation": PartyInvitationIcon,
  "events-party-mask": PartyMaskIcon,
  "events-party-whistle": PartyWhistleIcon,
};
