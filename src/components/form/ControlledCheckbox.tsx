import { Checkbox } from "../ui/checkbox";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";

interface ControlledCheckboxProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
}

export const ControlledCheckbox = ({
  name,
  control,
  label,
}: ControlledCheckboxProps) => {
  const {
    field: { onChange, value, ref },
    fieldState: { invalid, error },
  } = useController({ name, control });

  return (
    <Field invalid={invalid} errorText={error?.message}>
      <Checkbox
        color="black"
        ref={ref}
        checked={!!value}
        onCheckedChange={(e) => onChange(e.checked)}
        colorPalette="purple"
      >
        {label}
      </Checkbox>
    </Field>
  );
};
