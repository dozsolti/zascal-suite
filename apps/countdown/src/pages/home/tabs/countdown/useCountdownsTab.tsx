import { useInterval, Button, type TabHook, ButtonIcon } from "zascal-suite-ui";
import type { Countdown } from "@/data/types";
import { useCountdownStore } from "@/data/useCountdownStore";
import { countdownModel } from "@/data/countdown.model";
import { useEffect, useState } from "react";
import { type ContentState } from "@/components";
import {
  HourglassHighIcon,
  MagnifyingGlassIcon,
  PlusIcon,
} from "zascal-suite-ui/icons";
import { CountdownsTab } from "./countdowns-tab";
import { useNavigate } from "react-router";

export type CountdownData = Countdown & {
  remaining: { name: string; value: number }[];
  percentage: number;
};

function recalculateCountdowns(countdowns: Countdown[]): CountdownData[] {
  return countdowns.map((c) => ({
    ...c,
    remaining: countdownModel.to.remainingTimesArray(c),
    percentage: countdownModel.to.percentage(c),
  }));
}

export function useCountdownsTab(): TabHook {
  const navigate = useNavigate();

  const { countdowns } = useCountdownStore();
  countdowns.sort(countdownModel.sort.byPinned);

  const [countdownsData, setCountdownsData] = useState<CountdownData[]>(
    recalculateCountdowns(countdowns),
  );

  useEffect(() => {
    // oxlint-disable-next-line react/set-state-in-effect
    setCountdownsData(recalculateCountdowns(countdowns));
  }, [countdowns]);

  useInterval(
    () => setCountdownsData(recalculateCountdowns(countdowns)),
    1000,
    {
      autoInvoke: true,
    },
  );

  const state = ((): ContentState => {
    if (countdowns.length === 0) return "empty";
    if (countdownsData.length === 0) return "loading";
    return "content";
  })();

  const getActions = () => {
    switch (state) {
      case "empty":
      case "loading":
        return [];
      default:
        return [
          <ButtonIcon key="header-search" size="input-sm" variant="default">
            <MagnifyingGlassIcon size={14} />
          </ButtonIcon>,
          <Button
            key="header-new"
            leftSection={<PlusIcon size={14} />}
            onClick={() => navigate("/create", { preventScrollReset: true })}
          >
            New
          </Button>,
        ];
    }
  };

  return {
    name: "Countdowns",
    icon: <HourglassHighIcon size={24} weight="fill" />,
    actions: getActions(),
    component: <CountdownsTab countdownsData={countdownsData} state={state} />,
  };
}
