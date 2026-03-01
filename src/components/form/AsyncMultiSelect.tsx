import { useState, useEffect } from "react";
import {
  createListCollection,
  Input,
  Spinner,
  HStack,
  Text,
  Avatar,
  Box,
  Select as ChakraSelect,
} from "@chakra-ui/react";
import {
  SelectContent,
  SelectRoot,
  SelectTrigger,
  SelectValueText,
} from "../ui/select";
import { type Control, useController } from "react-hook-form";
import { useQuery } from "@tanstack/react-query";
import { fakeApi } from "../../api/fakeApi";
import { Field } from "../ui/field";

// Custom hook for debouncing
function useDebounce<T>(value: T, delay?: number): T {
  const [debouncedValue, setDebouncedValue] = useState<T>(value);
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedValue(value), delay || 500);
    return () => clearTimeout(timer);
  }, [value, delay]);
  return debouncedValue;
}

interface AsyncMultiSelectProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
  placeholder?: string;
  isTeam: boolean; // toggle between user/team mode
}

export const AsyncMultiSelect = ({
  name,
  control,
  label,
  placeholder,
  isTeam,
}: AsyncMultiSelectProps) => {
  const [inputValue, setInputValue] = useState("");
  const debouncedSearch = useDebounce(inputValue, 500);

  const {
    field: { onChange, value },
    fieldState: { invalid, error },
  } = useController({ name, control });

  const [isOpen, setIsOpen] = useState(false);

  const { data, isFetching } = useQuery({
    queryKey: ["executors", debouncedSearch, isTeam],
    queryFn: () => fakeApi.fetchExecutors(debouncedSearch, isTeam),
    enabled: isOpen,
  });

  const mappedData = (data || []).map((opt) => ({
    ...opt,
    value: opt.id,
    label: opt.name,
  }));

  const collection = createListCollection({ items: mappedData });

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <SelectRoot
        collection={collection}
        multiple
        value={value || []}
        onValueChange={(e) => onChange(e.value)}
        onOpenChange={(e) => setIsOpen(e.open)}
        size="md"
        closeOnSelect={false}
      >
        <SelectTrigger borderRadius="xl" bg="white">
          {isFetching ? <Spinner size="sm" mr={2} /> : null}
          <SelectValueText placeholder={placeholder} color="black" />
        </SelectTrigger>
        <SelectContent>
          {/* Custom search input inside select */}
          <Input
            size="sm"
            placeholder="Поиск..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            mb={2}
          />
          {mappedData.map((opt) => {
            const isSelected = value?.includes(opt.value) || false;
            return (
              <ChakraSelect.Item
                item={opt}
                key={opt.value}
                justifyContent="space-between"
              >
                <HStack>
                  <Avatar.Root size="xs">
                    <Avatar.Image src={opt.avatarUrl} />
                    <Avatar.Fallback name={opt.label} />
                  </Avatar.Root>
                  <Text>{opt.label}</Text>
                </HStack>

                {/* Checkbox for visual multi-select feedback */}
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
          {mappedData.length === 0 && (
            <Text p={2} fontSize="sm" color="gray.500">
              Нет данных
            </Text>
          )}
        </SelectContent>
      </SelectRoot>
    </Field>
  );
};
