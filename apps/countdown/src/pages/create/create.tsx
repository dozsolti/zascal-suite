import { PageLayout, useForm } from "zascal-suite-ui";
import { countdownModel } from "@/data/countdown.model";
import { COLOR_SWATCH } from "@/utils/color";
import { useCountdownStore } from "@/data/useCountdownStore";
import CountdownCard from "@/components/countdown-card";
import { ClockCountdownIcon } from "zascal-suite-ui/icons";
import { useNavigate } from "react-router";
import dayjs from "dayjs";
import { useState } from "react";
import {
  TextInput,
  DatePicker,
  Button,
  ColorInput,
  Textarea,
  Divider,
  Text,
  useDisclosure,
  Collapse,
} from "zascal-suite-ui";
import type { Countdown } from "@/data/types";
import { IconPicker } from "./components/icon-picker";

function useCreatePage(navigate: (path: string) => void) {
  const { addCountdown } = useCountdownStore();

  const form = useForm({
    initialValues: countdownModel.to.createFormDefault(),
    onValuesChange: (values) => {
      setPreviewCountdown(countdownModel.to.preview(null, values));
    },
  });
  const [previewCountdown, setPreviewCountdown] = useState<Countdown>(
    countdownModel.to.preview(null, form.values),
  );

  const onSubmit = (values: typeof form.values) => {
    addCountdown({
      id: `${new Date().getTime()}`,
      name: values.name,
      createdAt: new Date(),
      endsAt: new Date(values.endsAt),
      startsAt: new Date(),
      description: values.description,
      color: values.color,
      icon: values.icon,
    });
    navigate("/");
  };

  return { form, previewCountdown, onSubmit };
}

export default function CreatePage() {
  const navigate = useNavigate();

  const { form, previewCountdown, onSubmit } = useCreatePage(navigate);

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
          onSubmit={form.onSubmit(onSubmit)}
        >
          <div
            className="top-15 z-10 sticky pb-3"
            style={{ backgroundColor: "#222" }}
          >
            <CountdownCard c={previewCountdown} disabled={true} />
          </div>
          <div className="flex gap-2">
            <ColorInput
              withEyeDropper={false}
              swatches={COLOR_SWATCH}
              disallowInput
              size="lg"
              key={form.key("color")}
              flex="0"
              {...form.getInputProps("color")}
            />
            <TextInput
              placeholder="Countdown name"
              required
              autoFocus
              flex="1"
              autoCapitalize="none"
              size="lg"
              key={form.key("name")}
              {...form.getInputProps("name")}
            />
          </div>
          <IconPicker
            color={form.getInputProps("color").value}
            value={form.getInputProps("icon").value}
            onChange={(value) => form.setFieldValue("icon", value)}
          />

          <DatePicker
            headerControlsOrder={["level", "previous", "next"]}
            styles={{
              calendarHeaderLevel: {
                justifyContent: "flex-start",
                paddingInlineStart: 8,
              },
            }}
            fullWidth
            size="xs"
            minDate={dayjs().add(1, "day").toDate()}
            key={form.key("endsAt")}
            {...form.getInputProps("endsAt")}
          />
          {/* <TimePicker label="Time" clearable /> */}

          <Divider label={<Text>More details</Text>} onClick={toggle} />
          <Collapse expanded={expanded}>
            <Textarea
              placeholder="Description"
              key={form.key("description")}
              {...form.getInputProps("description")}
            />
          </Collapse>

          <Button
            type="submit"
            bg={form.getInputProps("color").value}
            mt="xs"
            size="md"
          >
            Save
          </Button>
        </form>
      </PageLayout>
    </>
  );
}
