import { AppShell, Burger, Tabs, Title } from "@mantine/core";
import { clamp, useDisclosure } from "@mantine/hooks";

import { useState } from "react";
import { doHaptic } from "../utils/haptics";
import { useSwipable } from "../utils/useSwipable";

export type PageLayoutProps = {
  title: string;
  icon?: React.ReactNode;
  navbar?: React.ReactNode;
  actionButtons?: React.ReactNode[] | "burger";
  tabs: { name: string; icon: React.ReactNode; component: React.ReactNode }[];
};

const TabHeight = 64;
export function PageLayout({
  title,
  navbar,
  icon,
  actionButtons,
  tabs,
}: PageLayoutProps) {
  const [opened, { toggle }] = useDisclosure();

  const [activeTab, setActiveTab] = useState<string>(tabs[0]!.name);

  const swipeable = useSwipable((dir) => {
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
          {icon}
          <Title order={3}>{title}</Title>
        </div>
        <div>
          {(actionButtons === "burger" || (!actionButtons && navbar)) && (
            <Burger
              opened={opened}
              onClick={toggle}
              hiddenFrom="sm"
              size="sm"
            />
          )}
          {actionButtons && actionButtons !== "burger" && (
            <div className="flex flex-nowrap gap-2">{actionButtons}</div>
          )}
        </div>
      </AppShell.Header>

      {navbar && <AppShell.Navbar>{navbar}</AppShell.Navbar>}

      <AppShell.Main {...swipeable}>
        <Tabs
          variant="default"
          radius="0"
          defaultValue={tabs[0]!.name}
          value={activeTab}
          onChange={(s) => setActiveTab(s!)}
          h={TabHeight}
        >
          {tabs.map((t) => (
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
            {tabs.map((t) => (
              <Tabs.Tab key={t.name} value={t.name}>
                <div className="flex flex-col items-center gap-1">
                  {t.icon}
                  {t.name}
                </div>
              </Tabs.Tab>
            ))}
          </Tabs.List>
        </Tabs>
      </AppShell.Main>
    </AppShell>
  );
}
