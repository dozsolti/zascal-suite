import { AppShell, Burger, Tabs, Title } from "@mantine/core";
import { clamp, useDisclosure } from "@mantine/hooks";

import { useState } from "react";
import { doHaptic } from "../utils/haptics";
import { useSwipable } from "../utils/useSwipable";
import { ButtonIcon } from "..";
import { CaretLeftIcon } from "@phosphor-icons/react";

export type TabHook = {
  name: string;
  icon: React.ReactNode;
  actions: React.ReactNode[];
  component: React.ReactNode;
};

export type PageLayoutProps = {
  title: string;
  icon?: React.ReactNode;
  navbar?: React.ReactNode;
  isHamburgerMenu?: boolean;
  children?: React.ReactNode;
  tabs?: TabHook[];
  onBack?: () => void;
};

const TabHeight = 64;
export function PageLayout({
  title,
  navbar,
  icon,
  isHamburgerMenu,
  tabs,
  onBack,
  children,
}: PageLayoutProps) {
  const [opened, { toggle }] = useDisclosure();

  const [activeTab, setActiveTab] = useState<string>(tabs?.[0]!.name ?? "");

  const swipeable = useSwipable((dir) => {
    if (!tabs) return;
    const i = tabs.findIndex((t) => t.name == activeTab);
    const j = clamp(i + dir, 0, tabs.length - 1);
    if (i == j) return;

    setActiveTab(tabs[j]!.name);
    doHaptic("tap");
  });

  return (
    <AppShell
      padding="md"
      header={{ height: 60 }}
      navbar={
        navbar
          ? {
              width: 300,
              breakpoint: "sm",
              collapsed: { mobile: !opened },
            }
          : undefined
      }
    >
      <AppShell.Header
        className="flex justify-between items-center p-4"
        withBorder={false}
      >
        <div className="flex flex-row gap-2">
          {onBack && (
            <ButtonIcon onClick={onBack} className="mr-2" variant="transparent">
              <CaretLeftIcon size={24} />
            </ButtonIcon>
          )}
          {icon}
          <Title order={3}>{title}</Title>
        </div>
        <div>
          {((isHamburgerMenu && navbar) || navbar) && (
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
          )}
          {!isHamburgerMenu && (
            <div className="flex flex-nowrap gap-2">
              {tabs?.find((t) => t.name == activeTab)?.actions}
            </div>
          )}
        </div>
      </AppShell.Header>

      {navbar && <AppShell.Navbar>{navbar}</AppShell.Navbar>}

      <AppShell.Main {...swipeable}>
        {tabs && (
          <Tabs
            variant="default"
            radius="0"
            defaultValue={tabs?.[0]!.name}
            value={activeTab}
            onChange={(s) => setActiveTab(s!)}
            h={TabHeight}
          >
            {tabs?.map((t) => (
              <Tabs.Panel key={t.name} value={t.name}>
                {t.component}
                <div style={{ height: TabHeight * 1.5 }} />
              </Tabs.Panel>
            ))}

            <Tabs.List
              grow
              justify="center"
              pos={"fixed"}
              bottom={0}
              left={0}
              right={0}
              bg="reverseAdaptive"
              className="z-10"
            >
              {tabs?.map((t) => (
                <Tabs.Tab key={t.name} value={t.name}>
                  <div className="flex flex-col items-center gap-1">
                    {t.icon}
                    {t.name}
                  </div>
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs>
        )}
        {children}
      </AppShell.Main>
    </AppShell>
  );
}
