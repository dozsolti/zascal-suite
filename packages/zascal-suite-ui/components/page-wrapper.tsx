import { AppShell, Burger, Title } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import { ButtonIcon } from "..";
import { CaretLeftIcon } from "@phosphor-icons/react";

export type PageLayoutWrapperProps = {
  title: string;
  icon?: React.ReactNode;
  navbar?: React.ReactNode;
  isHamburgerMenu?: boolean;
  actions?: React.ReactNode[];
  onBack?: () => void;
};

export function PageLayoutWrapper({
  title,
  navbar,
  icon,
  isHamburgerMenu,
  children,
  actions,
  onBack,
}: PageLayoutWrapperProps & { children: React.ReactNode }) {
  const [opened, { toggle }] = useDisclosure();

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
          {!isHamburgerMenu && actions && (
            <div className="flex flex-nowrap gap-2">{actions}</div>
          )}
        </div>
      </AppShell.Header>

      {navbar && <AppShell.Navbar>{navbar}</AppShell.Navbar>}

      {children}
    </AppShell>
  );
}
