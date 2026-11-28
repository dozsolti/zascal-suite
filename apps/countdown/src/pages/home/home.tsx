import {
  Button,
  ButtonIcon,
  Modal,
  PageLayout,
  useDisclosure,
} from "zascal-suite-ui";

import {
  ClockCountdownIcon,
  MagnifyingGlassIcon,
  HourglassHighIcon,
  HourglassLowIcon,
  PlusIcon,
  GearSixIcon,
} from "zascal-suite-ui/icons";
import CountdownsTab from "./tabs/countdowns-tab";
import NewCountdown from "./modals/new-countdown";

export default function HomePage() {
  const [opened, { open, close }] = useDisclosure(false);

  return (
    <>
      <PageLayout
        title="Countdown"
        icon={<ClockCountdownIcon size={32} />}
        actionButtons={[
          <ButtonIcon key="header-search" size="input-sm" variant="default">
            <MagnifyingGlassIcon size={14} />
          </ButtonIcon>,
          <Button
            key="header-new"
            leftSection={<PlusIcon size={14} />}
            onClick={open}
          >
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
      />
      <Modal
        opened={opened}
        onClose={close}
        title="Create Countdown"
        transitionProps={{ transition: "slide-up" }}
        classNames={{
          content: "fixed bottom-0 w-full",
        }}
        styles={{
          title: {
            fontSize: "20px",
            fontWeight: "bold",
          },
        }}
      >
        <NewCountdown onClose={close} />
      </Modal>
    </>
  );
}
