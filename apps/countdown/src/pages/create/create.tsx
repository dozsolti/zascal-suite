import { Checkbox, PageLayout, TimePicker, useForm } from "zascal-suite-ui";
import { useParams } from "react-router";
import { countdownModel } from "@/data/countdown.model";
import { COLOR_SWATCH, colorToStyles } from "@/utils/color";
import { useCountdownStore } from "@/data/useCountdownStore";
import CountdownCard from "@/components/countdown-card";
import { ClockCountdownIcon } from "zascal-suite-ui/icons";
import { useNavigate } from "react-router";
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
import { getTomorrow } from "@/utils/date";

function useCreatePage(navigate: (path: string) => void) {
  const { id } = useParams();
  const { getCountdownById, updateOrCreateCountdown } = useCountdownStore();
  const oldCountdown = getCountdownById(id);

  const form = useForm({
    initialValues: countdownModel.to.createFormDefault(oldCountdown),
    onValuesChange: (values) => {
      // if (values.time) {
      //   const [hour, minute] = values.time.split(":").map(Number);
      //   values.endsAt.setUTCHours(hour, minute, 0, 0);
      // } else {
      //   values.endsAt.setUTCHours(0, 0, 0, 0);
      // }
      setPreviewCountdown(countdownModel.to.preview(null, values));
    },
  });
  const [previewCountdown, setPreviewCountdown] = useState<Countdown>(
    countdownModel.to.preview(null, form.values),
  );

  const onSubmit = (values: typeof form.values) => {
    const obj = {
      id: `${new Date().getTime()}`,
      startsAt: new Date(),
      createdAt: new Date(),
      name: values.name,
      icon: values.icon,
      color: values.color,
      description: values.description,
      endsAt: new Date(values.endsAt),
      onlyWorkDays: values.onlyWorkDays,
    };
    if (oldCountdown) {
      obj.id = oldCountdown.id;
      obj.createdAt = oldCountdown.createdAt;
      obj.startsAt = oldCountdown.startsAt;
    }

    updateOrCreateCountdown(obj);
    navigate("/");
  };

  return { form, previewCountdown, onSubmit };
}

export default function CreatePage() {
  const navigate = useNavigate();

  const { form, previewCountdown, onSubmit } = useCreatePage(navigate);

  const [expanded, { toggle }] = useDisclosure(false);
  const { textColor, backgroundColor } = colorToStyles(previewCountdown.color);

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
          <div className="top-15 z-10 sticky">
            <CountdownCard c={previewCountdown} isPreview={true} />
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
          <div className="gap-2 grid grid-cols-1 md:grid-cols-2">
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
              type="default"
              minDate={getTomorrow().toDate()}
              key={form.key("endsAt")}
              {...form.getInputProps("endsAt")}
            />
            <TimePicker
              label="Time"
              clearable
              key={form.key("time")}
              {...form.getInputProps("time")}
            />
          </div>

          <Divider label={<Text>More details</Text>} onClick={toggle} />
          <Collapse expanded={expanded} className="space-y-4">
            <Checkbox
              label="Only work days?"
              size="md"
              color={form.getInputProps("color").value}
              key={form.key("onlyWorkDays")}
              {...form.getInputProps("onlyWorkDays", { type: "checkbox" })}
            />
            <Textarea
              placeholder="Description"
              key={form.key("description")}
              {...form.getInputProps("description")}
            />
          </Collapse>

          <Button
            type="submit"
            mt="xs"
            size="md"
            c={textColor}
            bg={backgroundColor}
          >
            Save
          </Button>
        </form>
      </PageLayout>
    </>
  );
}
