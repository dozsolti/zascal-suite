import { useNavigate } from "react-router";
import { IS_PRODUCTION, SHARE_URL } from "@/utils/constants";
import { countdownModel } from "@/data/countdown.model";
import type { Countdown } from "@/data/types";
import { colorToStyles } from "@/utils/color";
import { useState } from "react";
import {
  useClipboard,
  share,
  Menu,
  Overlay,
  Modal,
  useDisclosure,
  Group,
  Button,
} from "zascal-suite-ui";
import {
  CheckIcon,
  CopyIcon,
  ShareNetworkIcon,
  DownloadSimpleIcon,
  PencilSimpleIcon,
  PushPinIcon,
  TrashIcon,
  HourglassLowIcon,
} from "zascal-suite-ui/icons";
import { useCountdownStore } from "@/data/useCountdownStore";

const CLASS_ITEM_LABEL =
  "flex flex-col justify-center items-center text-center w-full pointer-events-none";

function useCountdownCardMenu(
  c: Countdown,
  isMenuPreview: boolean,
  isFinished: boolean,
  openDeleteModal: () => void,
) {
  const navigate = useNavigate();
  const clipboard = useClipboard({ timeout: 500 });
  const copyVariants = countdownModel.to.copyVariants(c);
  const [zIndex, setZIndex] = useState(0);
  const { deleteCountdown, setCountdownPinned } = useCountdownStore();

  const getItems = (): {
    label: string;
    disabled?: boolean;
    Icon: React.ElementType;
    iconWeigth?: "fill";
    onClick: () => void;
    closeMenuOnClick?: boolean;
  }[] => {
    if (isFinished) {
      if (isMenuPreview)
        return [
          {
            label: "Convert to Count up",
            Icon: HourglassLowIcon,
            iconWeigth: "fill",
            disabled: true,
            onClick: async () => {},
          },
        ];
      else
        return [
          {
            label: "Edit",
            Icon: PencilSimpleIcon,
            onClick: () => {
              navigate(`/edit/${c.id}`);
            },
          },
          {
            label: "Share",
            Icon: ShareNetworkIcon,
            onClick: async () => {
              const param = countdownModel.parse.url.to(c);
              share(c.name, `${SHARE_URL}/${param}`);
              if (!IS_PRODUCTION) navigate(`/share/${param}`);
            },
          },
          {
            label: "Convert to Count up",
            Icon: HourglassLowIcon,
            iconWeigth: "fill",
            disabled: true,
            onClick: async () => {},
          },
          {
            label: "Delete",
            Icon: TrashIcon,
            onClick: openDeleteModal,
          },
        ];
    }
    if (isMenuPreview)
      return [
        {
          label: "Copy as Text",
          Icon: CopyIcon,
          onClick: () => {},
        },
        {
          label: "Clone",
          Icon: CopyIcon,
          onClick: () => {},
        },
        {
          label: "Share",
          Icon: ShareNetworkIcon,
          onClick: async () => {},
        },
        {
          label: "Download",
          Icon: DownloadSimpleIcon,
          onClick: () => {},
        },
      ];

    return [
      {
        label: "Edit",
        Icon: PencilSimpleIcon,
        onClick: () => {
          navigate(`/edit/${c.id}`);
        },
      },
      {
        label: c.pinned ? "Unpin" : "Pin",
        Icon: PushPinIcon,
        iconWeigth: c.pinned ? "fill" : undefined,
        onClick: () => {
          setCountdownPinned(c.id, !c.pinned);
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
          const param = countdownModel.parse.url.to(c);
          share(c.name, `${SHARE_URL}/${param}`);
          if (!IS_PRODUCTION) navigate(`/share/${param}`);
        },
      },
      {
        label: "Download",
        Icon: DownloadSimpleIcon,
        disabled: true,
        onClick: () => {
          // Handle download action here
        },
      },
      {
        label: "Delete",
        Icon: TrashIcon,
        onClick: openDeleteModal,
      },
    ];
  };

  return {
    items: getItems(),
    zIndex,
    deleteCountdown,
    toggleZIndex: () => setZIndex(zIndex === 0 ? 201 : 0),
  };
}

export default function CountdownCardMenu({
  children,
  disabled,
  c,
  isMenuPreview = false,
  isFinished = false,
}: {
  children: React.ReactNode;
  disabled?: boolean;
  c: Countdown;
  isMenuPreview?: boolean;
  isFinished: boolean;
}) {
  const [opened, setOpened] = useState(false);
  const [
    openedDeleteModal,
    { open: openDeleteModal, close: closeDeleteModal },
  ] = useDisclosure(false);

  const { items, zIndex, toggleZIndex, deleteCountdown } = useCountdownCardMenu(
    c,
    isMenuPreview,
    isFinished,
    openDeleteModal,
  );
  const { textColor, backgroundColor, borderColor } = colorToStyles(c.color);

  const handleDelete = () => {
    closeDeleteModal();
    deleteCountdown(c.id);
    setOpened(false);
  };

  return (
    <Menu
      offset={5}
      width="target"
      position="bottom"
      disabled={disabled}
      transitionProps={{ transition: "slide-up", duration: 100 }}
      withOverlay={!disabled}
      middlewares={{ flip: false, shift: false, inline: true }}
      opened={opened}
      onChange={setOpened}
      onOpen={toggleZIndex}
      onClose={toggleZIndex}
    >
      <Menu.Target>
        <div
          style={{
            zIndex,
            position: "relative",
            opacity: opened ? 1 : !isFinished ? 1 : 0.5,
          }}
        >
          {children}
          <Modal
            opened={openedDeleteModal}
            onClose={closeDeleteModal}
            title={`Delete ${c.name}?`}
          >
            Are you sure you want to delete this countdown? This action cannot
            be undone.
            <Group mt="lg" justify="flex-end">
              <Button onClick={closeDeleteModal} variant="default">
                Cancel
              </Button>
              <Button onClick={handleDelete} color="red">
                Delete
              </Button>
            </Group>
          </Modal>
        </div>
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
            "gap-2 grid " +
            (items.length < 2
              ? "grid-cols-1"
              : items.length < 5
                ? "grid-cols-2"
                : "grid-cols-3")
          }
        >
          {items.map((item) => (
            <Menu.Item
              key={item.label}
              onClick={item.onClick}
              disabled={item.disabled}
              bg={backgroundColor}
              className="transition-transform active:translate-y-1 duration-100 ease-out"
              closeMenuOnClick={item.closeMenuOnClick}
              classNames={{
                itemLabel: CLASS_ITEM_LABEL,
              }}
              style={{
                color: textColor,
                opacity: item.disabled ? 0.35 : 1,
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
