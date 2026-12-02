import { Button, ButtonIcon, type TabHook } from "zascal-suite-ui";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  HourglassLowIcon,
} from "zascal-suite-ui/icons";

export function useCountupsTab(): TabHook {
  return {
    name: "Count Ups",
    icon: <HourglassLowIcon size={24} weight="fill" />,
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
    component: <div>Count Ups</div>,
  };
}
