import { Card, Group, Text, SegmentedControl, Avatar } from "zascal-suite-ui";
import { getIconPath } from "@/icons";
import { ALL_MOOD_ARRAY } from "@/data/contants";
import type { MoodVariant } from "@/data/types";

export function MoodPicker({
  value,
  onChange,
}: {
  value: MoodVariant | undefined;
  onChange: (m: MoodVariant) => void;
}) {
  return (
    <Card padding="sm">
      <Group justify="space-between" wrap="nowrap" mb="xs">
        <Text fw="bold">How are you feeling?</Text>
        <Text fz="sm">View more</Text>
      </Group>
      <SegmentedControl
        value={value || ""}
        fullWidth
        withItemsBorders={false}
        styles={{
          root: {
            backgroundColor: "transparent",
            padding: "0",
            overflowX: "visible",
          },
        }}
        data={ALL_MOOD_ARRAY.map((m) => ({
          label: (
            <div
              className="flex flex-col items-center"
              onClick={() => onChange(m.id)}
            >
              <Avatar
                src={getIconPath(m.imageIndex)}
                alt={m.title}
                size="lg"
                className="cursor-pointer"
                style={{
                  opacity: !value || value === m.id ? 1 : 0.5,
                }}
              />
              <Text fw={value === m.id ? "bold" : "lighter"}>{m.title}</Text>
            </div>
          ),
          value: m.id,
        }))}
      />
    </Card>
  );
}
