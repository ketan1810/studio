"use client"
import { Bar, BarChart, XAxis, YAxis } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, type ChartConfig } from "@/components/ui/chart"
import type { Transaction } from "@/lib/types"
import { useMemo } from "react"

interface SpendingChartProps {
    transactions: Transaction[];
}

export function SpendingChart({ transactions }: SpendingChartProps) {
    const chartData = useMemo(() => {
        const dailyExpenses: { [key: string]: number } = {};
        transactions
            .filter(t => t.type === 'expense')
            .forEach(t => {
                const date = new Date(t.date).toISOString().split('T')[0];
                dailyExpenses[date] = (dailyExpenses[date] || 0) + t.amount;
            });

        return Object.entries(dailyExpenses).map(([date, total]) => ({
            date: new Date(date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
            total,
        })).sort((a,b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    }, [transactions]);
    
    const chartConfig = {
      total: {
        label: "Spending",
        color: "hsl(var(--primary))",
      },
    } satisfies ChartConfig

    return (
        <Card>
            <CardHeader>
                <CardTitle>Spending Overview</CardTitle>
                <CardDescription>Your daily spending for the past month.</CardDescription>
            </CardHeader>
            <CardContent>
                <ChartContainer config={chartConfig} className="h-[300px] w-full">
                    <BarChart accessibilityLayer data={chartData}>
                        <XAxis dataKey="date" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
                        <YAxis tickLine={false} axisLine={false} tickMargin={8} fontSize={12} tickFormatter={(value) => `$${value}`} />
                        <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="dot" />} />
                        <Bar dataKey="total" fill="var(--color-total)" radius={4} />
                    </BarChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
