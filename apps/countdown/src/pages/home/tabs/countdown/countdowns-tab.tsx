import {
  Progress,
  Text,
  Card,
  Group,
  RollingNumber,
  Skeleton,
  EmptyState,
  Button,
  Menu,
  ButtonIcon,
  useClipboard,
} from "zascal-suite-ui";
import type { Countdown } from "@/data/types";
import { countdownModel } from "@/data/countdown.model";
import { ContentWrapper, type ContentState } from "@/components";
import {
  PencilSimpleIcon,
  MagnifyingGlassIcon,
  DotsThreeOutlineIcon,
  CheckIcon,
  TrashIcon,
  CopyIcon,
} from "zascal-suite-ui/icons";
import type { CountdownData } from "./useCountdownsTab";

function CountdownItemSkeleton() {
  return (
    <Card mb="0" withBorder>
      <Card.Section></Card.Section>
      <Group justify="space-between" pt="sm">
        <Skeleton height={8} width="50%" />
        <Skeleton height={8} width="30%" />
      </Group>
      <Group pt="sm" justify="space-between" wrap="balance">
        {[1, 2].map((r) => (
          <div
            key={r}
            className="flex flex-row lg:flex-row md:flex-col xl:flex-col flex-1 items-end md:items-center xl:items-center gap-2"
          >
            <Skeleton height={32} />
          </div>
        ))}
      </Group>
    </Card>
  );
}

function CountdownItemMenu({ c }: { c: Countdown }) {
  const clipboard = useClipboard({ timeout: 500 });
  const copyVariants = countdownModel.to.copyVariants(c);

  return (
    <Menu shadow="md" width={200} position="bottom-end">
      <Menu.Target>
        <ButtonIcon variant="transparent">
          <DotsThreeOutlineIcon size={18} weight="fill" />
        </ButtonIcon>
      </Menu.Target>

      <Menu.Dropdown>
        <Menu.Item leftSection={<PencilSimpleIcon size={14} />}>Edit</Menu.Item>

        <Menu.Item
          onClick={() => clipboard.copy(copyVariants[0].value)}
          leftSection={
            clipboard.copied ? <CheckIcon size={16} /> : <CopyIcon size={14} />
          }
          closeMenuOnClick={false}
        >
          {clipboard.error
            ? "Copy failed."
            : clipboard.copied
              ? "Copied."
              : "Copy"}
        </Menu.Item>

        <Menu.Item color="red" leftSection={<TrashIcon size={14} />}>
          Delete
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}

function CountdownItem({ c }: { c: Countdown }) {
  const remaining = countdownModel.to.remainingTimesArray(c);
  const percentage = countdownModel.to.percentage(c);
  const hasPercentage = c.createdAt.getTime() != c.startsAt.getTime();

  return (
    <Card mb="0" withBorder>
      <Card.Section></Card.Section>
      <Group justify="space-between" align="flex-start" pt="sm">
        <div>
          <Text fw={500} size="lg">
            {c.name} {hasPercentage && `(${percentage.toFixed(0)}%)`}
          </Text>
          <Text size="xs" fw="lighter" lh=".5" fs="italic">
            {countdownModel.to.date(c, "short")}
          </Text>
        </div>
        <CountdownItemMenu c={c} />
      </Group>
      <Group pt="sm" justify="space-between" wrap="balance">
        {remaining.map((r) => (
          <div
            key={r.name}
            className="flex flex-row lg:flex-row md:flex-col xl:flex-col flex-1 items-baseline md:items-center xl:items-center gap-2"
          >
            <RollingNumber value={r.value} fz="24px" />
            <Text>{r.name}</Text>
          </div>
        ))}
      </Group>
      {hasPercentage && <Progress value={percentage} color="lime" mt="sm" />}
    </Card>
  );
}

export function CountdownsTab({
  countdownsData,
  state,
}: {
  countdownsData: CountdownData[];
  state: ContentState;
}) {
  return (
    <>
      <div className="gap-2 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        <ContentWrapper
          state={state}
          states={{
            empty: (
              <EmptyState
                icon={<MagnifyingGlassIcon />}
                title="No countdowns yet"
                description="Add a new countdown."
              >
                <EmptyState.Actions>
                  <Button variant="default">Create</Button>
                </EmptyState.Actions>
              </EmptyState>
            ),
            loading: countdownsData.map((c) => (
              <CountdownItemSkeleton key={c.id} />
            )),
            content: countdownsData.map((c) => (
              <CountdownItem c={c} key={c.id} />
            )),
          }}
        />
      </div>
    </>
  );
}
