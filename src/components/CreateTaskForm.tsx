import {
  Box,
  HStack,
  Stack,
  Text,
  Tabs,
  Button,
  IconButton,
  Icon,
} from "@chakra-ui/react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { FiX, FiCheckSquare, FiInfo } from "react-icons/fi";
import { toaster } from "./ui/toaster";

import type { TaskFormSchema } from "../schema/taskSchema";
import { taskSchema } from "../schema/taskSchema";
import { MOCK_TOPICS, MOCK_TAGS, MOCK_PERIODICITY } from "../mock-data";

// Form Components
import { ControlledInput } from "./form/ControlledInput";
import { ControlledTextarea } from "./form/ControlledTextarea";
import { ControlledSelect } from "./form/ControlledSelect";
import { ControlledMultiSelect } from "./form/ControlledMultiSelect";
import { AsyncMultiSelect } from "./form/AsyncMultiSelect";
import { ControlledSwitch } from "./form/ControlledSwitch";
import { ControlledCheckbox } from "./form/ControlledCheckbox";
import { ControlledDatePicker } from "./form/ControlledDatePicker";
import { ControlledFileUpload } from "./form/ControlledFileUpload";

export const CreateTaskForm = () => {
  const { control, handleSubmit } = useForm<TaskFormSchema>({
    resolver: zodResolver(taskSchema),
    mode: "onChange",
    defaultValues: {
      assignToTeam: false,
      routineTask: false,
      executors: [],
      tags: [],
    },
  });

  const onSubmit = (data: TaskFormSchema) => {
    console.log("Form Submitted:", data);
    toaster.create({ title: "Успешно завершено", type: "success" });
  };

  const onError = (errs: unknown) => {
    console.error("Form Errors:", errs);
    toaster.create({
      title: "Ошибка валидации. Проверьте поля.",
      type: "error",
    });
  };

  const isRoutine = useWatch({ control, name: "routineTask" });
  const assignToTeam = useWatch({ control, name: "assignToTeam" });

  return (
    <Box
      maxW="500px"
      w="full"
      bg="gray.50"
      borderRadius="2xl"
      p={4}
      position="relative"
      h="700px"
      overflowY="auto"
      css={{
        "&::-webkit-scrollbar": {
          display: "none",
        },
        scrollbarWidth: "none",
        msOverflowStyle: "none",
      }}
    >
      {/* Header */}
      <HStack justify="space-between" mb={4}>
        <HStack gap={2}>
          <Icon color="#7c3aed" fontSize="xl">
            <FiCheckSquare />
          </Icon>
          <Text fontWeight="bold" fontSize="lg" color="black">
            Создание задачи
          </Text>
        </HStack>
        <IconButton
          variant="outline"
          rounded="full"
          size="sm"
          aria-label="Close"
          color="gray.400"
          borderColor="gray.200"
          bg="transparent"
          _hover={{ bg: "gray.100" }}
        >
          <FiX />
        </IconButton>
      </HStack>

      {/* Tabs */}
      <Tabs.Root defaultValue="task" variant="enclosed" mb={4}>
        <Tabs.List
          bg="gray.50"
          borderWidth="1px"
          borderStyle="solid"
          borderColor="#7c3aed"
          borderRadius="3xl"
          w="full"
          display="flex"
          p={0}
        >
          <Tabs.Trigger
            value="task"
            w="50%"
            borderRadius="3xl"
            color="black"
            _selected={{ bg: "#7c3aed", color: "white" }}
          >
            Создание задачи
          </Tabs.Trigger>
          <Tabs.Trigger
            value="reminder"
            w="50%"
            borderRadius="3xl"
            color="black"
            _selected={{ bg: "#7c3aed", color: "white" }}
          >
            Создание напоминания
          </Tabs.Trigger>
        </Tabs.List>

        <Tabs.Content value="task">
          <form onSubmit={handleSubmit(onSubmit, onError)}>
            <Stack gap={4}>
              <ControlledTextarea
                name="context"
                control={control}
                label="Контекст задачи *"
                placeholder="Выполнить какую-нибудь задачу"
                color="black"
              />

              <HStack justify="space-between" mt={-2}>
                <ControlledSwitch
                  name="assignToTeam"
                  control={control}
                  label="Назначить на команду"
                  color="black"
                />
                <ControlledCheckbox
                  name="routineTask"
                  control={control}
                  label="Рутинная задача"
                />
              </HStack>

              {isRoutine && (
                <Box
                  borderWidth="2px"
                  borderStyle="dashed"
                  borderColor="purple.200"
                  borderRadius="xl"
                  p={4}
                  mt={2}
                >
                  <Stack gap={4}>
                    <ControlledInput
                      name="routineDetails.routineTitle"
                      control={control}
                      label="Название рутинной задачи"
                      placeholder="Укажите название"
                      color="black"
                    />

                    <ControlledSelect
                      name="routineDetails.periodicity"
                      control={control}
                      label="Периодичность"
                      placeholder="Выберите периодичность"
                      options={MOCK_PERIODICITY}
                    />

                    <ControlledTextarea
                      name="routineDetails.description"
                      control={control}
                      label="Описание"
                      placeholder="Описание рутинной задачи"
                      maxLength={1000}
                      color="black"
                    />
                  </Stack>
                </Box>
              )}

              <AsyncMultiSelect
                name="executors"
                control={control}
                label="Исполнители задачи"
                placeholder={
                  assignToTeam ? "Выберите команду" : "Укажите исполнителей"
                }
                isTeam={assignToTeam}
              />

              <ControlledDatePicker
                name="dueDate"
                control={control}
                label="Срок выполнения"
              />

              <ControlledSelect
                name="topic"
                control={control}
                label="Указать тему"
                placeholder="Выберите тему"
                options={MOCK_TOPICS}
              />

              <ControlledMultiSelect
                name="tags"
                control={control}
                label="Теги"
                placeholder="Укажите соответствующие теги"
                options={MOCK_TAGS}
              />

              <ControlledFileUpload
                name="files"
                control={control}
                label="Файлы"
              />

              <Button
                type="submit"
                colorScheme="purple"
                w="full"
                bg="#7c3aed"
                color="white"
                mt={4}
                _hover={{ bg: "#6d28d9" }}
                borderRadius="xl"
              >
                Создать задачу
              </Button>
            </Stack>
          </form>
        </Tabs.Content>

        <Tabs.Content
          value="reminder"
          p={12}
          textAlign="center"
          color="gray.500"
        >
          <Stack align="center" gap={3}>
            <Icon fontSize="4xl" color="gray.400">
              <FiInfo />
            </Icon>
            <Text fontSize="md">Эти элементы пока недоступны</Text>
          </Stack>
        </Tabs.Content>
      </Tabs.Root>
    </Box>
  );
};
