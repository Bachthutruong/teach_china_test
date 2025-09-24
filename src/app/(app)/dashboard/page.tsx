import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { mockUser } from "@/lib/mock-data";
import { Gem, Star, Zap } from "lucide-react";
import { DailyCheckin } from "@/components/dashboard/daily-checkin";
import { Progress } from "@/components/ui/progress";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"
import type { ChartConfig } from "@/components/ui/chart"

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

export default function DashboardPage() {
  const xpForNextLevel = 250;
  const progressPercentage = (mockUser.xp / xpForNextLevel) * 100;

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Welcome back, {mockUser.name.split(' ')[0]}!</h1>
        <p className="text-muted-foreground">Here&apos;s a summary of your learning journey.</p>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Level</CardTitle>
            <Star className="h-4 w-4 text-yellow-400" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUser.level}</div>
            <p className="text-xs text-muted-foreground">Next level at {xpForNextLevel} XP</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Experience (XP)</CardTitle>
            <Zap className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUser.xp}</div>
            <Progress value={progressPercentage} className="mt-2 h-2" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Coins</CardTitle>
            <Gem className="h-4 w-4 text-sky-500" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{mockUser.coins}</div>
            <p className="text-xs text-muted-foreground">Use in the store</p>
          </CardContent>
        </Card>
        <DailyCheckin />
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">This Week&apos;s XP</CardTitle>
        </CardHeader>
        <CardContent>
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
        </CardContent>
      </Card>
    </div>
  )
}
