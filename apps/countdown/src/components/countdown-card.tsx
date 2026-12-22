import { countdownModel } from "@/data/countdown.model";
import type { Countdown } from "@/data/types";
import {
  Card,
  Group,
  RollingNumber,
  Progress,
  Text,
  ButtonIcon,
  Image,
} from "zascal-suite-ui";
import CountdownCardMenu from "./countdown-card-menu";
import { DotsThreeOutlineIcon } from "zascal-suite-ui/icons";

import { ICONS_PATH_MAP } from "@/utils/icons";
import { colorToStyles } from "@/utils/color";

export default function CountdownCard({
  c,
  isPreview,
  isMenuPreview,
}: {
  c: Countdown;
  isPreview?: boolean;
  isMenuPreview?: boolean;
}) {
  const remaining = countdownModel.to.remainingTimesArray(c);
  const percentage = countdownModel.to.percentage(c);
  const hasPercentage = c.createdAt.getTime() != c.startsAt.getTime();
  const isFinished = !countdownModel.is.notFinished(c);

  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  return (
    <CountdownCardMenu
      c={c}
      disabled={isPreview}
      isMenuPreview={isMenuPreview}
      isFinished={isFinished}
    >
      <Card
        mb="0"
        px="sm"
        withBorder
        c={textColor}
        bg={backgroundColor}
        style={{ overflow: "visible", borderColor: borderColor }}
        className={
          isPreview
            ? ""
            : "active:translate-y-1 transition-transform duration-100 ease-out"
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
                {isFinished ? `Finished at ` : ""}
                {countdownModel.to.date(c, "short")}
              </Text>
            </div>
          </Group>

          <ButtonIcon variant="transparent">
            <DotsThreeOutlineIcon size={18} weight="fill" color={textColor} />
          </ButtonIcon>
        </Group>
        {!isFinished && (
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
        )}
        {hasPercentage && <Progress value={percentage} color="lime" mt="sm" />}
      </Card>
    </CountdownCardMenu>
  );
}
