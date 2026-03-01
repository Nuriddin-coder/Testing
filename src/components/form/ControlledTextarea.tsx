import { Textarea, type TextareaProps, Box, Text } from "@chakra-ui/react";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";

interface ControlledTextareaProps extends TextareaProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
  maxLength?: number;
}

export const ControlledTextarea = ({
  name,
  control,
  label,
  maxLength = 500,
  ...props
}: ControlledTextareaProps) => {
  const {
    field,
    fieldState: { invalid, error },
  } = useController({ name, control });

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <Box position="relative" w="full">
        <Textarea
          {...field}
          {...props}
          maxLength={maxLength}
          bg="white"
          color="gray.800"
          _placeholder={{ color: "gray.400" }}
          borderRadius="xl"
          resize="none"
          pb={8} // space for counter
        />
        <Text
          position="absolute"
          bottom={2}
          right={3}
          fontSize="xs"
          color="gray.400"
        >
          {field.value?.length || 0}/{maxLength}
        </Text>
      </Box>
    </Field>
  );
};
