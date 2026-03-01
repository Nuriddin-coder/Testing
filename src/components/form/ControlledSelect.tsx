import { createListCollection } from "@chakra-ui/react";
import {
  SelectContent,
  SelectItem,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "../ui/select";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";

interface ControlledSelectProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
  options: { id: string; label: string }[];
  placeholder?: string;
}

export const ControlledSelect = ({
  name,
  control,
  label,
  options,
  placeholder,
}: ControlledSelectProps) => {
  const {
    field: { onChange, value },
    fieldState: { invalid, error },
  } = useController({ name, control });

  const collection = createListCollection({
    items: options,
    itemToValue: (item) => item.id,
    itemToString: (item) => item.label,
  });

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <SelectRoot
        collection={collection}
        value={value ? [value] : []}
        onValueChange={(e) => onChange(e.value[0])}
        size="md"
      >
        <SelectTrigger borderRadius="xl" bg="white">
          <SelectValueText placeholder={placeholder} color="black" />
        </SelectTrigger>
        <SelectContent>
          {options.map((opt) => (
            <SelectItem item={opt} key={opt.id}>
              {opt.label}
            </SelectItem>
          ))}
        </SelectContent>
      </SelectRoot>
    </Field>
  );
};
