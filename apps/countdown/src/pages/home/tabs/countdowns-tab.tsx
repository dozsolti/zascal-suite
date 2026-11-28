import {
  Progress,
  Text,
  Card,
  Group,
  RollingNumber,
  Skeleton,
  useInterval,
} from "zascal-suite-ui";
import type { Countdown } from "@/data/types";
import { useCountdownStore } from "@/data/useCountdownStore";
import { countdownModel } from "@/data/countdown.model";
import { useState } from "react";

type CountdownData = Countdown & {
  remaining: { name: string; value: number }[];
  percentage: number;
};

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
function CountdownItem({ c }: { c: Countdown }) {
  const remaining = countdownModel.to.remainingTimesArray(c);
  const percentage = countdownModel.to.percentage(c);
  const hasPercentage = c.createdAt.getTime() != c.startsAt.getTime();

  return (
    <Card mb="0" withBorder>
      <Card.Section></Card.Section>
      <Group justify="space-between">
        <Text fw={500} size="lg" mt="sm">
          {c.name} {hasPercentage && `(${percentage.toFixed(0)}%)`}
        </Text>
        <Text>{countdownModel.to.date(c, "short")}</Text>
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

function recalculateCountdowns(countdowns: Countdown[]): CountdownData[] {
  return countdowns.map((c) => ({
    ...c,
    remaining: countdownModel.to.remainingTimesArray(c),
    percentage: countdownModel.to.percentage(c),
  }));
}
export default function CountdownsTab() {
  const { countdowns } = useCountdownStore();
  const [countdownsData, setCountdownsData] = useState<CountdownData[]>(
    recalculateCountdowns(countdowns),
  );

  useInterval(
    () => setCountdownsData(recalculateCountdowns(countdowns)),
    1000,
    {
      autoInvoke: true,
    },
  );

  return (
    <>
      <div className="gap-2 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
        {countdowns.length === 0 && <Text>No countdowns</Text>}
        {countdownsData.length === 0 &&
          countdowns.length > 0 &&
          countdowns.map((c) => <CountdownItemSkeleton key={c.id} />)}
        {countdownsData.map((c) => (
          <CountdownItem c={c} key={c.id} />
        ))}
      </div>
    </>
  );
}
