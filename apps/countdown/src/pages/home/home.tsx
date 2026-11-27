import { Button, ButtonIcon, PageLayout } from "zascal-suite-ui";

import {
  ClockCountdownIcon,
  MagnifyingGlassIcon,
  HourglassHighIcon,
  HourglassLowIcon,
  PlusIcon,
  GearSixIcon,
} from "zascal-suite-ui/icons";
import CountdownsTab from "./tabs/countdowns";

export default function HomePage() {
  return (
    <PageLayout
      title="Countdown"
      icon={<ClockCountdownIcon size={32} />}
      actionButtons={[
        <ButtonIcon key="header-search" size="input-sm" variant="default">
          <MagnifyingGlassIcon size={14} />
        </ButtonIcon>,
        <Button key="header-new" leftSection={<PlusIcon size={14} />}>
          New
        </Button>,
      ]}
      tabs={[
        {
          name: "Countdowns",
          icon: <HourglassHighIcon size={24} weight="fill" />,
          component: <CountdownsTab />,
        },
        {
          name: "Count Ups",
          icon: <HourglassLowIcon size={24} weight="fill" />,
          component: <div>Count Ups</div>,
        },
        {
          name: "Settings",
          icon: <GearSixIcon size={24} />,
          component: <div>Settings</div>,
        },
      ]}
    ></PageLayout>
  );
}
