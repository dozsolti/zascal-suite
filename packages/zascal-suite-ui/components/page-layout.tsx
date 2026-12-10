import { AppShell } from "@mantine/core";
import type { PageLayoutWrapperProps } from "./page-wrapper";

import { PageLayoutWrapper } from "./page-wrapper";

export type PageLayoutProps = PageLayoutWrapperProps & {
  children: React.ReactNode;
  centerContent?: boolean;
};

export function PageLayout({
  children,
  centerContent,
  ...props
}: PageLayoutProps) {
  return (
    <PageLayoutWrapper {...props}>
      <AppShell.Main
        className={centerContent ? "items-center justify-center grid" : ""}
      >
        {children}
      </AppShell.Main>
    </PageLayoutWrapper>
  );
}
