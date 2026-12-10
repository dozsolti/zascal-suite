import { Card, Group, Skeleton, EmptyState, Button } from "zascal-suite-ui";
import { useNavigate } from "react-router";
import { ContentWrapper, type ContentState } from "@/components";
import { MagnifyingGlassIcon } from "zascal-suite-ui/icons";
import type { CountdownData } from "./useCountdownsTab";
import CountdownCard from "@/components/countdown-card";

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

export function CountdownsTab({
  countdownsData,
  state,
}: {
  countdownsData: CountdownData[];
  state: ContentState;
}) {
  const navigate = useNavigate();
  return (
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
              <Button variant="default" onClick={() => navigate("/create")}>
                Create
              </Button>
            </EmptyState.Actions>
          </EmptyState>
        ),
        loading: countdownsData.map((c) => (
          <CountdownItemSkeleton key={c.id} />
        )),
        content: (
          <div className="gap-2 grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 pb-28">
            {countdownsData.map((c, index) => (
              <div
                key={c.id}
                onClick={(e) =>
                  e.currentTarget.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                    inline: "nearest",
                  })
                }
                className={
                  "cursor-pointer " +
                  (index != 0 && !c.pinned && countdownsData[index - 1].pinned
                    ? " mt-4"
                    : "")
                }
              >
                <CountdownCard c={c} key={c.id} />
              </div>
            ))}
          </div>
        ),
      }}
    />
  );
}
