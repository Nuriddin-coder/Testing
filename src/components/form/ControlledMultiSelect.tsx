import { createListCollection } from "@chakra-ui/react";
import {
  SelectContent,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "../ui/select";
import { Box, Select as ChakraSelect } from "@chakra-ui/react";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";

interface ControlledMultiSelectProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
  options: { id: string; label: string }[];
  placeholder?: string;
}

export const ControlledMultiSelect = ({
  name,
  control,
  label,
  options,
  placeholder,
}: ControlledMultiSelectProps) => {
  const {
    field: { onChange, value },
    fieldState: { invalid, error },
  } = useController({ name, control });

  const mappedOptions = options.map((opt) => ({
    ...opt,
    value: opt.id,
  }));

  const collection = createListCollection({ items: mappedOptions });

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <SelectRoot
        collection={collection}
        value={value || []}
        onValueChange={(e) => onChange(e.value)}
        multiple
        size="md"
      >
        <SelectTrigger borderRadius="xl" bg="white">
          <SelectValueText placeholder={placeholder} color="black" />
        </SelectTrigger>
        <SelectContent>
          {mappedOptions.map((opt) => {
            const isSelected = value?.includes(opt.value) || false;
            return (
              <ChakraSelect.Item
                item={opt}
                key={opt.value}
                justifyContent="space-between"
              >
                {opt.label}
                <Box
                  w="16px"
                  h="16px"
                  borderWidth="1px"
                  borderColor={isSelected ? "purple.500" : "gray.300"}
                  bg={isSelected ? "purple.500" : "transparent"}
                  borderRadius="sm"
                  display="flex"
                  alignItems="center"
                  justifyContent="center"
                >
                  {isSelected && (
                    <Box w="8px" h="8px" bg="white" borderRadius="sm" />
                  )}
                </Box>
              </ChakraSelect.Item>
            );
          })}
        </SelectContent>
      </SelectRoot>
    </Field>
  );
};
