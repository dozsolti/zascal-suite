import { AppShell } from "@mantine/core";
import type { PageLayoutWrapperProps } from "./page-wrapper";

import { PageLayoutWrapper } from "./page-wrapper";

export type PageLayoutProps = PageLayoutWrapperProps & {
  children: React.ReactNode;
};

export function PageLayout({ children, ...props }: PageLayoutProps) {
  return (
    <PageLayoutWrapper {...props}>
      <AppShell.Main>{children}</AppShell.Main>
    </PageLayoutWrapper>
  );
}
