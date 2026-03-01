import { Input, type InputProps } from "@chakra-ui/react";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";

interface ControlledInputProps extends InputProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
}

export const ControlledInput = ({
  name,
  control,
  label,
  ...props
}: ControlledInputProps) => {
  const {
    field,
    fieldState: { invalid, error },
  } = useController({ name, control });

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <Input
        {...field}
        {...props}
        variant="outline"
        bg="white"
        color="gray.800"
        _placeholder={{ color: "gray.400" }}
        borderRadius="xl"
      />
    </Field>
  );
};
