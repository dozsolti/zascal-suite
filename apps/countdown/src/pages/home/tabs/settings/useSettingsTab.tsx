import { Button, ButtonIcon, type TabHook } from "zascal-suite-ui";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  GearSixIcon,
} from "zascal-suite-ui/icons";

export function useSettingsTab(): TabHook {
  return {
    name: "Settings",
    icon: <GearSixIcon size={24} weight="fill" />,
    actions: [
      <ButtonIcon key="header-search" size="input-sm" variant="default">
        <MagnifyingGlassIcon size={14} />
      </ButtonIcon>,
      <Button
        key="header-new"
        leftSection={<PlusIcon size={14} />}
        onClick={() => {}}
      >
        New
      </Button>,
    ],
    component: <div>Settings</div>,
  };
}
