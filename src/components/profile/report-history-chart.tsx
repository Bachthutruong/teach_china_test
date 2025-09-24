"use client"

import * as React from "react"
import { Label, Pie, PieChart } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { mockReports } from "@/lib/mock-data"

const chartConfig = {
  reports: {
    label: "Reports",
  },
  approved: {
    label: "Approved",
    color: "hsl(var(--chart-1))",
  },
  pending: {
    label: "Pending",
    color: "hsl(var(--chart-2))",
  },
  rejected: {
    label: "Rejected",
    color: "hsl(var(--destructive))",
  },
}

export function ReportHistoryChart() {
  const reportStats = React.useMemo(() => {
    const stats = {
      approved: mockReports.filter(r => r.status === 'Approved').length,
      pending: mockReports.filter(r => r.status === 'Pending').length,
      rejected: mockReports.filter(r => r.status === 'Rejected').length,
    }
    return [
      { name: 'approved', value: stats.approved, fill: 'var(--color-approved)' },
      { name: 'pending', value: stats.pending, fill: 'var(--color-pending)' },
      { name: 'rejected', value: stats.rejected, fill: 'var(--color-rejected)' },
    ];
  }, []);

  const totalReports = React.useMemo(() => {
    return reportStats.reduce((acc, curr) => acc + curr.value, 0)
  }, [reportStats])

  return (
      <ChartContainer
        config={chartConfig}
        className="mx-auto aspect-square h-[200px]"
      >
        <PieChart>
          <ChartTooltip
            cursor={false}
            content={<ChartTooltipContent hideLabel />}
          />
          <Pie
            data={reportStats}
            dataKey="value"
            nameKey="name"
            innerRadius={60}
            strokeWidth={5}
          >
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-bold"
                      >
                        {totalReports.toLocaleString()}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24}
                        className="fill-muted-foreground"
                      >
                        Reports
                      </tspan>
                    </text>
                  )
                }
              }}
            />
          </Pie>
        </PieChart>
      </ChartContainer>
  )
}
