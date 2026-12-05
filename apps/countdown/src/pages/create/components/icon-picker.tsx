import { Image, Card, Text, InputWrapper, doHaptic } from "zascal-suite-ui";
import { ICONS, ICONS_PATH_MAP } from "@/utils/icons";
import { colorToStyles } from "@/utils/color";

export function IconPicker({
  color,
  value,
  onChange,
}: {
  color: string;
  value: string;
  onChange: (value: string) => void;
}) {
  const { backgroundColor, borderColor, textColor } = colorToStyles(color);
  const onPress = (iconValue: string) => {
    onChange(iconValue);
    doHaptic("tap");
  };
  return (
    <InputWrapper label="Icon" required>
      <div className="flex gap-2 overflow-x-scroll">
        {ICONS.map((icon) => (
          <Card
            key={icon.value}
            className="justify-center items-center min-w-24 aspect-auto"
            p="xs"
            onClick={() => onPress(icon.value)}
            withBorder
            style={{
              backgroundColor:
                value === icon.value ? backgroundColor : undefined,
              borderColor: value === icon.value ? borderColor : undefined,
            }}
          >
            <Image
              src={ICONS_PATH_MAP[icon.value]!}
              alt={icon.label}
              radius="md"
              h={64}
              w="auto"
              fit="contain"
            />
            <Text
              size="sm"
              textWrap="balance"
              ta="center"
              c={value === icon.value ? textColor : undefined}
            >
              {icon.label}
            </Text>
          </Card>
        ))}
      </div>
    </InputWrapper>
  );
}
