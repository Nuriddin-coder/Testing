import { Switch, type SwitchProps } from "../ui/switch";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";

interface ControlledSwitchProps extends SwitchProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
}

export const ControlledSwitch = ({
  name,
  control,
  label,
  ...props
}: ControlledSwitchProps) => {
  const {
    field: { onChange, value, ref },
    fieldState: { invalid, error },
  } = useController({ name, control });

  return (
    <Field invalid={invalid} errorText={error?.message}>
      <Switch
        ref={ref}
        checked={!!value}
        onCheckedChange={(e) => onChange(e.checked)}
        colorPalette="purple"
        {...props}
      >
        {label}
      </Switch>
    </Field>
  );
};
