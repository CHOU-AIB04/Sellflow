"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"

// 1. The Trend Data
const chartData = [
  { date: "Jan 20", visits: 250, orders: 12 },
  { date: "Jan 21", visits: 300, orders: 15 },
  { date: "Jan 22", visits: 400, orders: 20 },
  { date: "Jan 23", visits: 280, orders: 12 },
  { date: "Jan 24", visits: 350, orders: 18 },
  { date: "Jan 25", visits: 300, orders: 15 },
  { date: "Jan 26", visits: 280, orders: 12 },
]

// 2. The Configuration
const chartConfig = {
  visits: {
    label: "Visits",
    color: "#9ca3af", 
  },
  orders: {
    label: "Orders",
    color: "#eab308", 
  },
}

export default function TrafficChart() {
  return (
    <Card className="bg-[#1e1e1e] border-gray-800 text-white">
      <CardHeader>
        <CardTitle>Traffic & Conversions</CardTitle>
        <CardDescription className="text-gray-400">
          Daily store visits vs actual orders placed.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <ChartContainer config={chartConfig} className="h-[250px] w-full">
          <AreaChart
            data={chartData}
            margin={{ left: -20, right: 12, top: 12, bottom: 0 }}
          >
            <CartesianGrid vertical={false} stroke="#333" strokeDasharray="3 3" />
            <XAxis
              dataKey="date"
              tickLine={false}
              axisLine={false}
              tickMargin={8}
              stroke="#888"
            />
            <YAxis tickLine={false} axisLine={false} stroke="#888" />
            <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
            
            <Area
              dataKey="visits"
              type="monotone"
              fill="var(--color-visits)"
              fillOpacity={0.1}
              stroke="var(--color-visits)"
              strokeWidth={2}
            />
            <Area
              dataKey="orders"
              type="monotone"
              fill="var(--color-orders)"
              fillOpacity={0.3}
              stroke="var(--color-orders)"
              strokeWidth={3}
            />
          </AreaChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}