import type { MoodVariant, Mood } from "@/data/types";
import {
  Avatar,
  Button,
  DateTimePicker,
  Group,
  Modal,
  TextInput,
  Textarea,
  useForm,
} from "zascal-suite-ui";
import { ImageSquareIcon, LinkSimpleIcon } from "zascal-suite-ui/icons";
import { getIconFromMood } from "@/data/contants";
import dayjs from "dayjs";
import { useMoodHistoryStore } from "@/data/mood.store";

const uuid = () =>
  globalThis.crypto?.randomUUID?.() ??
  "10000000-1000-4000-8000-100000000000".replace(/[018]/g, (c) =>
    (
      +c ^
      (crypto.getRandomValues(new Uint8Array(1))[0] & (15 >> (+c / 4)))
    ).toString(16),
  );

function useCreateMood({
  moodId,
  onClose,
}: {
  moodId: MoodVariant | undefined;
  onClose: () => void;
}) {
  const { logMood } = useMoodHistoryStore();
  const form = useForm({
    initialValues: {
      title: "",
      description: "",
      // oxlint-disable-next-line react/purity
      date: new Date(),
    },
  });
  const onSubmit = (values: typeof form.values) => {
    if (!moodId) return alert("Mood ID is required");

    try {
      let mood: Mood = {
        id: uuid(),
        title: values.title,
        description: values.description,
        createdAt: new Date(),
        value: moodId,
        date: values.date,
      };
      logMood(mood);
      form.reset();
      onClose();
    } catch (error) {
      console.error(error);
      alert(error);
    }
  };
  return { form, onSubmit };
}
export default function CreateMoodModal({
  opened,
  onClose,
  moodId,
}: {
  opened: boolean;
  onClose: () => void;
  moodId: MoodVariant | undefined;
}) {
  const { form, onSubmit } = useCreateMood({ moodId, onClose });

  if (!moodId) return null;

  return (
    <>
      <Modal
        opened={opened}
        onClose={onClose}
        withCloseButton={false}
        yOffset="0"
        styles={{
          inner: {
            alignItems: "flex-end",
            padding: "0",
          },
          content: {
            minWidth: "100%",
            borderBottomLeftRadius: 0,
            borderBottomRightRadius: 0,
          },
        }}
        transitionProps={{
          transition: "slide-up",
        }}
      >
        <form
          onSubmit={form.onSubmit(onSubmit)}
          className="flex flex-col items-center gap-4"
        >
          <Avatar
            src={getIconFromMood(moodId)}
            alt={moodId}
            size="xl"
            mt="sm"
          />
          <TextInput
            w={"100%"}
            label="Title"
            required
            {...form.getInputProps("title")}
          />
          <Textarea
            w={"100%"}
            placeholder="Describe your mood"
            {...form.getInputProps("description")}
          />

          <Group wrap="balance" justify="start" w="100%">
            <Button
              size="xs"
              disabled
              variant="outline"
              leftSection={<ImageSquareIcon />}
            >
              Add Image
            </Button>
            <Button
              size="xs"
              disabled
              variant="outline"
              leftSection={<LinkSimpleIcon />}
            >
              Add Link
            </Button>
            <DateTimePicker
              value={form.values.date}
              dropdownType="modal"
              onChange={(date) =>
                date && form.setFieldValue("date", dayjs(date).toDate())
              }
            />
          </Group>
          <Group wrap="nowrap" w="100%">
            <Button flex={1} variant="transparent" onClick={onClose}>
              Cancel
            </Button>
            <Button flex={3} type="submit">
              Save
            </Button>
          </Group>
        </form>
      </Modal>
    </>
  );
}
