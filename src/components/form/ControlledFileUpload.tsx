import { Box, Text, HStack, IconButton } from "@chakra-ui/react";
import { type Control, useController } from "react-hook-form";
import { Field } from "../ui/field";
import { useRef } from "react";
import { FiPaperclip, FiTrash2 } from "react-icons/fi";

interface ControlledFileUploadProps {
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  control: Control<any>;
  label?: string;
  maxFiles?: number;
}

export const ControlledFileUpload = ({
  name,
  control,
  label,
  maxFiles = 3,
}: ControlledFileUploadProps) => {
  const {
    field: { onChange, value },
    fieldState: { invalid, error },
  } = useController({ name, control });

  const inputRef = useRef<HTMLInputElement>(null);
  const files: File[] = value || [];

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const newFiles = Array.from(e.target.files);
      const updatedFiles = [...files, ...newFiles].slice(0, maxFiles);
      onChange(updatedFiles);
    }
    if (inputRef.current) inputRef.current.value = "";
  };

  const removeFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    onChange(newFiles.length > 0 ? newFiles : undefined);
  };

  return (
    <Field label={label} invalid={invalid} errorText={error?.message}>
      <Box w="full">
        <HStack
          w="full"
          borderWidth="1px"
          borderColor={invalid ? "red.500" : "gray.200"}
          borderRadius="xl"
          bg="white"
          px={3}
          py={2}
          cursor="pointer"
          onClick={() => inputRef.current?.click()}
          justifyContent="space-between"
          _hover={{ borderColor: "purple.500" }}
          minH="40px"
        >
          <Text color="gray.400" fontSize="md">
            Прикрепите файлы
          </Text>
          <FiPaperclip color="#7c3aed" />
        </HStack>
        <input
          type="file"
          ref={inputRef}
          style={{ display: "none" }}
          multiple
          onChange={handleFileChange}
        />

        {files.length > 0 && (
          <Box mt={2}>
            {files.map((file, i) => (
              <HStack
                key={i}
                justifyContent="space-between"
                bg="white"
                p={2}
                borderRadius="md"
                borderWidth="1px"
                mb={1}
              >
                <Text fontSize="sm" truncate color="black">
                  {file.name}
                </Text>
                <IconButton
                  aria-label="Remove"
                  size="xs"
                  variant="ghost"
                  colorPalette="red"
                  onClick={() => removeFile(i)}
                >
                  <FiTrash2 />
                </IconButton>
              </HStack>
            ))}
          </Box>
        )}
      </Box>
    </Field>
  );
};
