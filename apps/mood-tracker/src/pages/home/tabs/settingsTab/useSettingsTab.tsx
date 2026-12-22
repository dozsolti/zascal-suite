import type { TabHook } from "zascal-suite-ui";
import { GearSixIcon } from "zascal-suite-ui/icons";

export function useSettingsTab(): TabHook {
  return {
    name: "Settings",
    icon: <GearSixIcon size={28} />,
    component: <div>Settings</div>,
  };
}
