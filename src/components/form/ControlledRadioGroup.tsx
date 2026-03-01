import { Radio, RadioGroup } from "../ui/radio";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";
import { HStack } from "@chakra-ui/react";

interface ControlledRadioGroupProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
  options: { value: string; label: string }[];
}

export const ControlledRadioGroup = ({
  name,
  control,
  label,
  options,
}: ControlledRadioGroupProps) => {
  const {
    field: { onChange, value },
    fieldState: { invalid, error },
  } = useController({ name, control });

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <RadioGroup
        value={value}
        onValueChange={(e) => onChange(e.value)}
        colorPalette="purple"
      >
        <HStack gap={6}>
          {options.map((opt) => (
            <Radio key={opt.value} value={opt.value}>
              {opt.label}
            </Radio>
          ))}
        </HStack>
      </RadioGroup>
    </Field>
  );
};
