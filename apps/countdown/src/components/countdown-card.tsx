import { countdownModel } from "@/data/countdown.model";
import type { Countdown } from "@/data/types";
import {
  Card,
  Group,
  RollingNumber,
  Progress,
  useClipboard,
  Menu,
  Text,
  ButtonIcon,
  Image,
} from "zascal-suite-ui";
import {
  DotsThreeOutlineIcon,
  PencilSimpleIcon,
  CheckIcon,
  CopyIcon,
  TrashIcon,
} from "zascal-suite-ui/icons";

import { ICONS_PATH_MAP } from "@/utils/icons";
import { colorToStyles } from "@/utils/color";

export default function CountdownCard({
  c,
  disabled,
}: {
  c: Countdown;
  disabled?: boolean;
}) {
  const remaining = countdownModel.to.remainingTimesArray(c);
  const percentage = countdownModel.to.percentage(c);
  const hasPercentage = c.createdAt.getTime() != c.startsAt.getTime();

  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  return (
    <Card
      mb="0"
      mt={c.icon ? "md" : undefined}
      withBorder
      c={textColor}
      bg={backgroundColor}
      style={{ overflow: "visible", borderColor: borderColor }}
    >
      <Card.Section></Card.Section>
      <Group justify="space-between" align="flex-start" pt="sm" wrap="nowrap">
        <Group gap="xs" wrap="nowrap">
          {c.icon && (
            <Image
              src={ICONS_PATH_MAP[c.icon]}
              alt={c.icon}
              // fit="contain"
              w={50}
              h={80}
              style={{
                marginTop: "-36px",
                marginRight: "16px",
                overflow: "visible",
              }}
            />
          )}
          <div>
            <Text fw={500} size="lg" lh="1">
              {c.name} {hasPercentage && `(${percentage.toFixed(0)}%)`}
            </Text>
            <Text size="xs" fw="lighter" fs="italic">
              {countdownModel.to.date(c, "short")}
            </Text>
          </div>
        </Group>
        <CountdownItemMenu c={c} color={textColor} disabled={disabled} />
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
function CountdownItemMenu({
  c,
  color,
  disabled,
}: {
  c: Countdown;
  color: string;
  disabled?: boolean;
}) {
  const clipboard = useClipboard({ timeout: 500 });
  const copyVariants = countdownModel.to.copyVariants(c);

  return (
    <Menu shadow="md" width={200} position="bottom-end" disabled={disabled}>
      <Menu.Target>
        <ButtonIcon variant="transparent">
          <DotsThreeOutlineIcon size={18} weight="fill" color={color} />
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
