import {
  Avatar,
  Text,
  Timeline,
  Button,
  useDisclosure,
  EmptyState,
  Menu,
} from "zascal-suite-ui";
import CreateMoodModal from "./modal/create-mood.modal";

import { MoodPicker } from "./components/mood-picker";
import { CalendarDotsIcon } from "zascal-suite-ui/icons";
import { useState } from "react";
import type { MoodVariant } from "@/data/types";
import { useMoodHistoryStore } from "@/data/mood.store";
import { getIconFromMood } from "@/data/contants";
import { ContentWrapper } from "@/content-state";

export function HomeComponent() {
  const [mood, setMood] = useState<MoodVariant | undefined>(undefined);

  const handleMoodPress = (m: MoodVariant) => {
    if (m === mood) {
      setMood(undefined);
    } else {
      setMood(m);
      open();
    }
  };
  const [opened, { open, close }] = useDisclosure(false);

  const onCloseModal = () => {
    setMood(undefined);
    close();
  };

  const headline = "Today is a good day to smile!";

  return (
    <>
      <CreateMoodModal opened={opened} onClose={onCloseModal} moodId={mood} />

      <div className="flex md:flex-row flex-col gap-4">
        <div className="space-y-4">
          <Text fw="lighter" fs="oblique" fz="h1">
            {headline}
          </Text>
          <MoodPicker value={mood} onChange={handleMoodPress} />
          <Button
            color="gray"
            variant="outline"
            fullWidth
            leftSection={<CalendarDotsIcon />}
          >
            See full history
          </Button>
        </div>
        <MoodHistory />
      </div>
    </>
  );
}

function MoodHistoryItem({ mood }: { mood: any }) {
  const { deleteMood } = useMoodHistoryStore();
  const [zIndex, setZIndex] = useState(0);
  return (
    <Timeline.Item
      title={mood.title}
      bullet={<Avatar src={getIconFromMood(mood.value)} alt={mood.title} />}
      mt="md"
      style={{ zIndex }}
    >
      <Menu
        withOverlay
        onOpen={() => setZIndex(201)}
        onClose={() => setZIndex(0)}
        width="target"
      >
        <Menu.Target>
          <div>
            <Text c="dimmed" size="sm">
              {mood.description}
            </Text>
            <Text size="xs" mt={4}>
              {new Date(mood.createdAt).toLocaleString()}
            </Text>
          </div>
        </Menu.Target>
        <Menu.Dropdown>
          <Menu.Item
            color="red"
            onClick={() => confirm("Are you sure?") && deleteMood(mood.id)}
          >
            Delete
          </Menu.Item>
        </Menu.Dropdown>
      </Menu>
    </Timeline.Item>
  );
}
function MoodHistory() {
  const { moodHistory } = useMoodHistoryStore();
  return (
    <div>
      <Text fw="bold" my="sm">
        Recent moods
      </Text>

      <ContentWrapper
        state={moodHistory.length === 0 ? "empty" : "content"}
        states={{
          empty: (
            <EmptyState
              title="No moods yet"
              description="Press an emoji to record your mood."
            />
          ),
          loading: <p>Loading...</p>,
          content: (
            <Timeline lineWidth="2">
              {moodHistory.map((m) => (
                <MoodHistoryItem key={m.id} mood={m} />
              ))}
            </Timeline>
          ),
        }}
      />
    </div>
  );
}
