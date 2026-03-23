"use client"

import { Pie, PieChart } from "recharts"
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

// 1. The Mock Data 
const chartData = [
  { status: "delivered", orders: 200, fill: "var(--color-delivered)" },
  { status: "shipped", orders: 150, fill: "var(--color-shipped)" },
  { status: "confirmed", orders: 80, fill: "var(--color-confirmed)" },
  { status: "pending", orders: 45, fill: "var(--color-pending)" },
  { status: "returned", orders: 25, fill: "var(--color-returned)" },
]

// 2. The Color Configuration (No TS Types needed)
const chartConfig = {
  orders: { label: "Orders" },
  delivered: { label: "Delivered", color: "#22c55e" }, 
  shipped: { label: "Shipped", color: "#a855f7" },     
  confirmed: { label: "Confirmed", color: "#3b82f6" }, 
  pending: { label: "Pending", color: "#eab308" },     
  returned: { label: "Returned", color: "#ef4444" },   
}

export default function OrderStatusChart() {
  return (
    <Card className="flex flex-col bg-[#1e1e1e] border-gray-800 text-white">
      <CardHeader className="items-center pb-0">
        <CardTitle>Order Pipeline</CardTitle>
        <CardDescription className="text-gray-400">Current active orders</CardDescription>
      </CardHeader>
      <CardContent className="flex-1 pb-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square max-h-[250px]"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={chartData}
              dataKey="orders"
              nameKey="status"
              innerRadius={60} 
              strokeWidth={5}
            />
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}