import { ButtonIcon, type TabHook } from "zascal-suite-ui";
import { GearSixIcon, SmileyStickerIcon } from "zascal-suite-ui/icons";
import { HomeComponent } from "./HomeTab";

export function useHomeTab(): TabHook {
  return {
    name: "Home",
    icon: <SmileyStickerIcon size={28} />,
    actions: [
      <ButtonIcon key="settings" onClick={() => {}} variant="transparent">
        <GearSixIcon size={28} />
      </ButtonIcon>,
    ],
    component: <HomeComponent />,
  };
}
