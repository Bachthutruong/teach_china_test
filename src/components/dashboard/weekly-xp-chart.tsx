"use client"

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

const chartData = [
  { day: "Mon", xp: 5 },
  { day: "Tue", xp: 10 },
  { day: "Wed", xp: 7 },
  { day: "Thu", xp: 15 },
  { day: "Fri", xp: 12 },
  { day: "Sat", xp: 20 },
  { day: "Sun", xp: 8 },
]

const chartConfig = {
  xp: {
    label: "XP",
    color: "hsl(var(--primary))",
  },
} satisfies ChartConfig

export function WeeklyXpChart() {
  return (
    <ChartContainer config={chartConfig} className="h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="day"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <ChartTooltip
          cursor={false}
          content={<ChartTooltipContent indicator="dot" />}
        />
        <Bar dataKey="xp" fill="var(--color-xp)" radius={8} />
      </BarChart>
    </ChartContainer>
  )
}
