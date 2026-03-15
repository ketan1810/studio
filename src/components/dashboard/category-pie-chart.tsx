"use client"
import { Pie, PieChart, Cell } from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent, type ChartConfig } from "@/components/ui/chart"
import type { Transaction, Category } from "@/lib/types"
import { useMemo } from "react"

interface CategoryPieChartProps {
    transactions: Transaction[];
    categories: Category[];
}

export function CategoryPieChart({ transactions, categories }: CategoryPieChartProps) {
    const chartData = useMemo(() => {
        const categorySpending = transactions
            .filter(t => t.type === 'expense')
            .reduce((acc, t) => {
                const categoryName = categories.find(c => c.id === t.categoryId)?.name || 'Other';
                acc[categoryName] = (acc[categoryName] || 0) + t.amount;
                return acc;
            }, {} as { [key: string]: number });

        return Object.entries(categorySpending).map(([name, value]) => ({ name, value, fill: '' }));
    }, [transactions, categories]);

    const chartConfig = useMemo(() => {
        const config: ChartConfig = {};
        chartData.forEach((item, index) => {
            const colorVar = `var(--chart-${(index % 5) + 1})`
            config[item.name] = {
                label: item.name,
                color: `hsl(${colorVar})`
            }
            item.fill = `hsl(${colorVar})`
        });
        return config;
    }, [chartData]);
    
    return (
        <Card>
            <CardHeader>
                <CardTitle>Category Breakdown</CardTitle>
                <CardDescription>How your spending is distributed across categories.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
                <ChartContainer config={chartConfig} className="mx-auto aspect-square h-[300px]">
                    <PieChart>
                        <ChartTooltip content={<ChartTooltipContent nameKey="name" hideLabel />} />
                        <Pie data={chartData} dataKey="value" nameKey="name" innerRadius={60} outerRadius={110} strokeWidth={2}>
                           {chartData.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={entry.fill} />
                           ))}
                        </Pie>
                        <ChartLegend
                            content={<ChartLegendContent nameKey="name" />}
                            className="-mt-4 flex flex-wrap justify-center"
                        />
                    </PieChart>
                </ChartContainer>
            </CardContent>
        </Card>
    )
}
