import { Box, Flex } from "@chakra-ui/react";
import { CreateTaskForm } from "./components/CreateTaskForm";
import { Toaster } from "./components/ui/toaster";

function App() {
  return (
    <Box className="bg-white">
      <Flex justify="center" pt={2}>
        <CreateTaskForm />
      </Flex>
      <Toaster />
    </Box>
  );
}

export default App;
