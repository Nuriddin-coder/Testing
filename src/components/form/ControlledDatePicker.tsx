import { Input, HStack, IconButton } from "@chakra-ui/react";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";
import { FiCalendar } from "react-icons/fi";

interface ControlledDatePickerProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
}

export const ControlledDatePicker = ({
  name,
  control,
  label,
}: ControlledDatePickerProps) => {
  const {
    field,
    fieldState: { invalid, error },
  } = useController({ name, control });

  const dateStr = field.value || "";
  const [datePart = "", timePart = ""] = dateStr.includes("T")
    ? dateStr.split("T")
    : [dateStr, ""];

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newDate = e.target.value;
    field.onChange(newDate ? `${newDate}T${timePart || "00:00"}` : "");
  };

  const handleTimeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newTime = e.target.value;
    if (datePart) {
      field.onChange(`${datePart}T${newTime}`);
    }
  };

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <HStack gap={4} w="full" alignItems="center">
        <Input
          type="date"
          value={datePart}
          onChange={handleDateChange}
          onBlur={field.onBlur}
          variant="outline"
          bg="white"
          color="black"
          borderRadius="xl"
          flex={1}
        />
        <Input
          type="time"
          value={timePart}
          onChange={handleTimeChange}
          onBlur={field.onBlur}
          variant="outline"
          bg="white"
          color="black"
          borderRadius="xl"
          flex={1}
        />
        <IconButton
          variant="ghost"
          aria-label="Calendar"
          color="#7c3aed"
          fontSize="2xl"
          _hover={{ bg: "transparent" }}
        >
          <FiCalendar />
        </IconButton>
      </HStack>
    </Field>
  );
};
