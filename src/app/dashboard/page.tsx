"use client";
import { useEffect, useState } from "react";
import { Box, Container, Flex, Grid, GridItem, HStack, Text } from "@chakra-ui/react";
import PageLayout from "@/components/layout/page-layout";
import MainChart from "@/components/features/portfolio-chart";
import PortfolioAllocation from "@/components/features/portfolio-allocation";
import AddTransaction from "@/components/features/add-transaction";
import PortfolioTable from "@/components/features/portfolio-table";
import TimeRangeSelector from "@/components/features/time-range-selector";
import { allocationData, portfolioChartData } from "@/lib/mock-data";
import { messages } from "@/lib/messages";

export default function DashboardPage() {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  if (!isMounted) return null;

  return (
    <PageLayout>
      <Container
        maxW="container.xl"
        py={8}
        display="flex"
        flexDirection="column"
        flex="1"
      >
        <Grid templateColumns={{ base: "1fr", lg: "repeat(12, 1fr)" }} gap="6" p="0">
          <GridItem
            colSpan={{ base: 12, lg: 8 }}
            bg="app.bg.surface"
            rounded="xl"
            shadow="sm"
            display="flex"
            alignItems="stretch"
          >
            <Flex w="full" p={6} direction="column" align="stretch">
              <Flex
                justify="space-between"
                mb={{ base: "4", md: "8" }}
                align={{ base: "flex-start", md: "center" }}
                direction={{ base: "column", md: "row" }}
                gap={{ base: "4", md: "0" }}
              >
                <Box>
                  <Text color="app.fg.muted" fontSize="sm" fontWeight="medium">{messages.dashboard.totalBalance}</Text>
                  <HStack align="baseline" gap="2">
                    <Text fontSize={{ base: "2xl", md: "3xl" }} fontWeight="bold" color="app.fg.balance">
                      $124,592.00
                    </Text>
                    <Text color="green.500" fontSize="sm" fontWeight="bold">+2.4%</Text>
                  </HStack>
                </Box>

                <Box alignSelf={{ base: "flex-start", md: "auto" }}>
                  <TimeRangeSelector />
                </Box>
              </Flex>
              <MainChart data={portfolioChartData} />
            </Flex>
          </GridItem>

          <GridItem colSpan={{ base: 12, lg: 4 }}>
            <Flex direction="column" gap="6" h="full">
              <PortfolioAllocation data={allocationData} />
              <AddTransaction />
            </Flex>
          </GridItem>

          <GridItem colSpan={12} rounded="xl">
            <PortfolioTable />
          </GridItem>
        </Grid>
      </Container>
    </PageLayout>
  );
}
