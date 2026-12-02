import { PageLayout } from "zascal-suite-ui";
import { ClockCountdownIcon } from "zascal-suite-ui/icons";
import { useNavigate } from "react-router";
import dayjs from "dayjs";
import { useState } from "react";
import { useCountdownStore } from "@/data/useCountdownStore";
import {
  Input,
  DateTimePicker,
  Button,
  ColorInput,
  Textarea,
  Divider,
  Text,
  useDisclosure,
  Collapse,
  Group,
} from "zascal-suite-ui";

export default function CreatePage() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [date, setDate] = useState<string | null>("");
  const [color, setColor] = useState("");
  const [description, setDescription] = useState("");
  const { addCountdown } = useCountdownStore();

  const [expanded, { toggle }] = useDisclosure(false);

  return (
    <>
      <PageLayout
        title="Create"
        icon={<ClockCountdownIcon size={32} />}
        onBack={() => navigate("/")}
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (!date) return;
            addCountdown({
              id: `${new Date().getTime()}`,
              name,
              createdAt: new Date(),
              endsAt: new Date(date),
              startsAt: new Date(),
              description,
            });
            navigate("/");
          }}
        >
          <Input
            placeholder="Countdown name"
            required
            value={name}
            onChange={(e) => setName(e.currentTarget.value)}
          />

          <DateTimePicker
            label="Date"
            required
            minDate={dayjs().format("YYYY-MM-DD")}
            color={color}
            value={date}
            onChange={setDate}
          />
          <Group grow wrap="nowrap">
            <Input.Wrapper label="Icon">
              <Input placeholder="Icon picker" disabled />
            </Input.Wrapper>
            <ColorInput
              format="hex"
              label="Color"
              withEyeDropper={false}
              disallowInput
              closeOnColorSwatchClick
              value={color}
              onChange={setColor}
              swatches={[
                "#2e2e2e",
                "#868e96",
                "#fa5252",
                "#e64980",
                "#be4bdb",
                "#7950f2",
                "#4c6ef5",
                "#228be6",
                "#15aabf",
                "#12b886",
                "#40c057",
                "#82c91e",
                "#fab005",
                "#fd7e14",
              ]}
            />
          </Group>
          <Divider label={<Text>More details</Text>} onClick={toggle} />
          <Collapse expanded={expanded}>
            <Textarea
              placeholder="Description"
              value={description}
              onChange={(event) => setDescription(event.currentTarget.value)}
            />
          </Collapse>
          <Button type="submit" bg={color}>
            Create countdown
          </Button>
        </form>
      </PageLayout>
    </>
  );
}
