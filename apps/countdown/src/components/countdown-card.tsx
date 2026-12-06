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
  share,
  Overlay,
} from "zascal-suite-ui";
import {
  DotsThreeOutlineIcon,
  PencilSimpleIcon,
  CheckIcon,
  ShareNetworkIcon,
  CopyIcon,
  TrashIcon,
  PushPinIcon,
  DownloadSimpleIcon,
} from "zascal-suite-ui/icons";

import { ICONS_PATH_MAP } from "@/utils/icons";
import { colorToStyles } from "@/utils/color";
import { useNavigate } from "react-router";
import { SHARE_URL } from "@/utils/constants";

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

  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  return (
    <MenuWrapper c={c} disabled={isPreview} isMenuPreview={isMenuPreview}>
      <Card
        mb="0"
        mt="md"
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

const CLASS_ITEM_LABEL =
  "flex flex-col justify-center items-center text-center w-full pointer-events-none";

function MenuWrapper({
  children,
  disabled,
  c,
  isMenuPreview,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  c: Countdown;
  isMenuPreview?: boolean;
}) {
  const clipboard = useClipboard({ timeout: 500 });
  const copyVariants = countdownModel.to.copyVariants(c);
  const [zIndex, setZIndex] = useState(0);
  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  const navigate = useNavigate();
  const [isPinned, setIsPinned] = useState(false);

  const items: {
    label: string;
    Icon: React.ElementType;
    iconWeigth?: "fill";
    onClick: () => void;
    closeMenuOnClick?: boolean;
  }[] = isMenuPreview
    ? [
        {
          label: clipboard.error
            ? "Copy failed"
            : clipboard.copied
              ? "Copied"
              : "Copy as Text",
          Icon: clipboard.copied ? CheckIcon : CopyIcon,
          closeMenuOnClick: false,
          onClick: () => {
            clipboard.copy(copyVariants[0].value);
          },
        },
        {
          label: "Clone",
          Icon: CopyIcon,
          closeMenuOnClick: false,
          onClick: () => {
            clipboard.copy(copyVariants[0].value);
          },
        },
        {
          label: "Share",
          Icon: ShareNetworkIcon,
          onClick: async () => {
            share(c.name, `${SHARE_URL}/${countdownModel.parse.url.to(c)}`);
          },
        },
        {
          label: "Download",
          Icon: DownloadSimpleIcon,
          onClick: () => {
            // Handle download action here
          },
        },
      ]
    : [
        {
          label: "Edit",
          Icon: PencilSimpleIcon,
          onClick: () => {
            navigate(`/edit/${c.id}`);
          },
        },
        {
          label: isPinned ? "Unpin" : "Pin",
          closeMenuOnClick: false,
          Icon: PushPinIcon,
          iconWeigth: isPinned ? "fill" : undefined,
          onClick: () => {
            setIsPinned(!isPinned);
          },
        },
        {
          label: clipboard.error
            ? "Copy failed"
            : clipboard.copied
              ? "Copied"
              : "Copy as Text",
          Icon: clipboard.copied ? CheckIcon : CopyIcon,
          closeMenuOnClick: false,
          onClick: () => {
            clipboard.copy(copyVariants[0].value);
          },
        },
        {
          label: "Share",
          Icon: ShareNetworkIcon,
          onClick: async () => {
            share(c.name, `${SHARE_URL}/${countdownModel.parse.url.to(c)}`);
          },
        },
        {
          label: "Download",
          Icon: DownloadSimpleIcon,
          onClick: () => {
            // Handle download action here
          },
        },
        {
          label: "Delete",
          Icon: TrashIcon,
          onClick: () => {
            // Handle delete action here
          },
        },
      ];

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
        <div style={{ zIndex, position: "relative" }}>{children}</div>
      </Menu.Target>
      <Menu.Dropdown
        bg={backgroundColor}
        style={{
          borderColor: borderColor,
          pointerEvents: isMenuPreview ? "none" : "auto",
        }}
      >
        <div
          className={
            "gap-2 grid " + (isMenuPreview ? "grid-cols-2" : "grid-cols-3")
          }
        >
          {items.map((item) => (
            <Menu.Item
              key={item.label}
              onClick={item.onClick}
              color={textColor}
              bg={backgroundColor}
              className="transition-transform active:translate-y-1 duration-100 ease-out"
              closeMenuOnClick={item.closeMenuOnClick}
              classNames={{
                itemLabel: CLASS_ITEM_LABEL,
              }}
            >
              <item.Icon size={28} weight={item.iconWeigth} />
              {item.label}
            </Menu.Item>
          ))}
        </div>
        {isMenuPreview && (
          <Overlay color="#000" backgroundOpacity={0.35} blur={1}>
            <div className="flex justify-center items-center h-full text-white text-center">
              Install the app and create your countdowns.
            </div>
          </Overlay>
        )}
      </Menu.Dropdown>
    </Menu>
  );
}
