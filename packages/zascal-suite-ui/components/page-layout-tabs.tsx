import { AppShell, FloatingIndicator, Tabs } from "@mantine/core";
import { clamp } from "@mantine/hooks";

import { useState } from "react";
import { doHaptic } from "../utils/haptics";
import { useSwipable } from "../utils/useSwipable";
import { PageLayoutWrapper, type PageLayoutWrapperProps } from "./page-wrapper";
// import classes from "./page-layout-tabs.css";

export type TabHook = {
  name: string;
  icon: React.ReactNode;
  actions?: React.ReactNode[];
  component: React.ReactNode;
};

export type PageLayoutProps = PageLayoutWrapperProps & {
  tabs: TabHook[];
};

const TabHeight = 64;

export function PageLayoutTabs({ tabs, ...props }: PageLayoutProps) {
  const [rootRef, setRootRef] = useState<HTMLDivElement | null>(null);
  const [controlsRefs, setControlsRefs] = useState<
    Record<string, HTMLButtonElement | null>
  >({});
  const setControlRef = (val: string) => (node: HTMLButtonElement) => {
    controlsRefs[val] = node;
    setControlsRefs(controlsRefs);
  };

  const [activeTab, setActiveTab] = useState<string>(tabs[0]!.name ?? "");

  const swipeable = useSwipable((dir) => {
    if (!tabs) return;
    const i = tabs.findIndex((t) => t.name == activeTab);
    const j = clamp(i + dir, 0, tabs.length - 1);
    if (i == j) return;

    setActiveTab(tabs[j]!.name);
    doHaptic("tap");
  });

  return (
    <PageLayoutWrapper
      {...props}
      actions={tabs.find((t) => t.name == activeTab)?.actions}
    >
      <AppShell.Main {...swipeable}>
        {tabs && (
          <Tabs
            variant="none"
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
              p="xs"
              bg="#1a1a1a"
              className="z-10"
              ref={setRootRef}
            >
              <FloatingIndicator
                target={activeTab ? controlsRefs[activeTab] : null}
                parent={rootRef}
                bg="gray"
                bdrs="sm"
              />
              {tabs.map((t) => (
                <Tabs.Tab
                  key={t.name}
                  value={t.name}
                  ref={setControlRef(t.name)}
                >
                  <div className="flex flex-col items-center gap-1">
                    {t.icon}
                    {t.name}
                  </div>
                </Tabs.Tab>
              ))}
            </Tabs.List>
          </Tabs>
        )}
      </AppShell.Main>
    </PageLayoutWrapper>
  );
}
