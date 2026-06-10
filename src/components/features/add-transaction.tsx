"use client";
import { Box, Input, InputElement, Text } from "@chakra-ui/react";
import { SearchIcon } from "@chakra-ui/icons";

export default function AddTransaction() {
  return (
    <Box p={6} bg="app.bg.surface" rounded="xl" shadow="sm">
      <Text color="app.fg" fontWeight="bold" mb={4}>Add a transaction</Text>
      <Box>
        <InputElement placement="start">
          <SearchIcon color="app.fg.muted" />
        </InputElement>
        <Input
          placeholder="Search symbol..."
          ps="10"
          name=""
          bg="app.bg.input"
          border="none"
        />
      </Box>
    </Box>
  );
}
