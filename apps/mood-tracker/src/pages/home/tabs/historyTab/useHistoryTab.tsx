import type { TabHook } from "zascal-suite-ui";
import { CalendarDotsIcon } from "zascal-suite-ui/icons";

export function useHistoryTab(): TabHook {
  return {
    name: "History",
    icon: <CalendarDotsIcon size={28} />,
    component: <div>History</div>,
  };
}
