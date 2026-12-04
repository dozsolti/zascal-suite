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
  "christmas-tree": "src/assets/images/icons/events-christmas-tree-128.webp",
  "christmas-stocking":
    "src/assets/images/icons/events-christmas-stocking-256.webp",
  "events-party-hat": "src/assets/images/icons/png/events-party-hat-128.png",
  "events-party-invitation":
    "src/assets/images/icons/png/events-party-invitation-128.png",
  "events-party-mask": "src/assets/images/icons/png/events-party-mask-128.png",
  "events-party-whistle":
    "src/assets/images/icons/png/events-party-whistle-128.png",
};
