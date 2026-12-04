import { Stack, Text, Card, Group, Badge } from "zascal-suite-ui";
import { Button, ButtonIcon, type TabHook } from "zascal-suite-ui";
import {
  MagnifyingGlassIcon,
  PlusIcon,
  HourglassLowIcon,
} from "zascal-suite-ui/icons";

interface CountupItem {
  id: string;
  title: string;
  startedAt: string;
}

const mockCountups: CountupItem[] = [
  { id: "1", title: "Since I quit smoking", startedAt: "2024-01-01" },
  { id: "2", title: "Working at this job", startedAt: "2023-06-15" },
  { id: "3", title: "Learning to code", startedAt: "2022-03-10" },
];

function CountupsList() {
  return (
    <Stack gap="sm">
      {mockCountups.map((item) => (
        <Card key={item.id} withBorder radius="md" padding="md">
          <Group justify="space-between">
            <Stack gap={4}>
              <Text fw={600}>{item.title}</Text>
              <Text size="sm" c="dimmed">
                Started on {item.startedAt}
              </Text>
            </Stack>
            <Badge variant="light">Running</Badge>
          </Group>
        </Card>
      ))}
    </Stack>
  );
}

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
    component: <CountupsList />,
  };
}
