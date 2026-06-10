"use client";
import { Box, HStack, SimpleGrid, Text } from "@chakra-ui/react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";
import type { AllocationSegment } from "@/lib/types";
import { messages } from "@/lib/messages";

type PortfolioAllocationProps = {
  data: AllocationSegment[];
};

export default function PortfolioAllocation({ data }: PortfolioAllocationProps) {
  return (
    <Box p={6} bg="app.bg.surface" rounded="xl" shadow="sm">
      <Text color="app.fg" fontWeight="bold" mb={6}>{messages.dashboard.portfolioAllocation}</Text>

      <Box p={6} rounded="xl" color="app.fg">
        <Box height="180px">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                innerRadius={55}
                outerRadius={75}
                paddingAngle={8}
                dataKey="value"
                stroke="none"
              >
                {data.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Pie>
            </PieChart>
          </ResponsiveContainer>
        </Box>

        <SimpleGrid columns={2} spacing={4} mt={6}>
          {data.map((item) => (
            <HStack key={item.name} spacing={3}>
              <Box w="3" h="3" rounded="full" bg={item.color} flexShrink={0} />
              <Box>
                <Text fontSize="xs" fontWeight="bold">{item.name}</Text>
                <Text color="app.fg.muted" fontSize="10px">{item.value}%</Text>
              </Box>
            </HStack>
          ))}
        </SimpleGrid>
      </Box>
    </Box>
  );
}
