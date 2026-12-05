import { countdownModel } from "@/data/countdown.model";
import type { Countdown } from "@/data/types";
import { useState } from "react";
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
  isPreview,
}: {
  c: Countdown;
  isPreview?: boolean;
}) {
  const remaining = countdownModel.to.remainingTimesArray(c);
  const percentage = countdownModel.to.percentage(c);
  const hasPercentage = c.createdAt.getTime() != c.startsAt.getTime();

  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  return (
    <MenuWrapper c={c} disabled={isPreview}>
      <Card
        mb="0"
        mt={c.icon ? "md" : undefined}
        withBorder
        c={textColor}
        bg={backgroundColor}
        style={{ overflow: "visible", borderColor: borderColor }}
        className={
          isPreview
            ? ""
            : "active:translate-y-1 transition-transform duration-100 ease-out "
        }
      >
        <Card.Section></Card.Section>
        <Group justify="space-between" align="flex-start" pt="xs" wrap="nowrap">
          <Group gap="xs" wrap="nowrap">
            {c.icon && (
              <Image
                src={ICONS_PATH_MAP[c.icon]}
                alt={c.icon}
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

          <ButtonIcon variant="transparent">
            <DotsThreeOutlineIcon size={18} weight="fill" color={textColor} />
          </ButtonIcon>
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
    </MenuWrapper>
  );
}

function MenuWrapper({
  children,
  disabled,
  c,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  c: Countdown;
}) {
  const clipboard = useClipboard({ timeout: 500 });
  const copyVariants = countdownModel.to.copyVariants(c);
  const [zIndex, setZIndex] = useState(0);
  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  return (
    <Menu
      width="target"
      position="bottom"
      disabled={disabled}
      transitionProps={{ transition: "slide-up", duration: 100 }}
      withOverlay={!disabled}
      offset={5}
      middlewares={{ flip: false, shift: false, inline: true }}
      onOpen={() => setZIndex(201)}
      onClose={() => setZIndex(0)}
    >
      <Menu.Target>
        <div style={{ zIndex }}>{children}</div>
      </Menu.Target>
      <Menu.Dropdown
        bg={backgroundColor}
        c={textColor}
        style={{ borderColor: borderColor }}
      >
        <Menu.Item
          leftSection={<PencilSimpleIcon size={14} />}
          bg={backgroundColor}
        >
          Edit
        </Menu.Item>

        <Menu.Item
          onClick={() => clipboard.copy(copyVariants[0].value)}
          bg={backgroundColor}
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
