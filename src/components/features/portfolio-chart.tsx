import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { Box, Text, useToken } from "@chakra-ui/react";
import type { TooltipContentProps } from "recharts";
import type { PriceDataPoint } from "@/lib/types";

type MainChartProps = {
  data: PriceDataPoint[];
};

export default function MainChart({ data }: MainChartProps) {
  const [gridColor, textColor, brandGreen] = useToken("colors", [
    "app.border",
    "app.fg.muted",
    "green.500",
  ]);

  return (
    <Box
      w="full"
      flex="1"
      position="relative"
      minH="300px"
      css={{
        "& *:focus": { outline: "none !important", boxShadow: "none !important" },
        "& .recharts-wrapper": { outline: "none !important" },
        "& .recharts-surface": { outline: "none !important" },
      }}
    >
      <Box position="absolute" inset="0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={brandGreen} stopOpacity={0.3} />
                <stop offset="95%" stopColor={brandGreen} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={gridColor} />

            <XAxis
              dataKey="time"
              axisLine={false}
              tickLine={false}
              tick={{ fill: textColor, fontSize: 11 }}
              minTickGap={30}
              dy={10}
            />

            <YAxis hide domain={["auto", "auto"]} />

            <Tooltip
              content={<CustomTooltip />}
              cursor={{ stroke: textColor, strokeWidth: 1, strokeDasharray: "4 4" }}
            />

            <Area
              type="monotone"
              dataKey="price"
              stroke={brandGreen}
              strokeWidth={2.5}
              fillOpacity={1}
              fill="url(#colorPrice)"
              animationDuration={2000}
            />
          </AreaChart>
        </ResponsiveContainer>
      </Box>
    </Box>
  );
}

function CustomTooltip({ active, payload }: TooltipContentProps<number, string>) {
  if (!active || !payload?.length) return null;

  const point = payload[0].payload as PriceDataPoint;
  const value = payload[0].value as number;

  return (
    <Box
      bg="app.bg.surface"
      p="3"
      shadow="2xl"
      borderRadius="lg"
      border="1px solid"
      opacity={0.9}
      borderColor="app.border"
      backdropFilter="blur(8px)"
    >
      <Text fontSize="xs" color="app.fg.muted" mb="1">
        {point.time}
      </Text>
      <Text fontSize="md" fontWeight="bold" color="app.fg">
        ${value.toLocaleString()}
      </Text>
    </Box>
  );
}
