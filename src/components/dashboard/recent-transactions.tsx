import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import Link from 'next/link'
import type { Transaction, Category } from "@/lib/types"
import { cn } from "@/lib/utils"
import { ArrowRight } from "lucide-react"

interface RecentTransactionsProps {
    transactions: Transaction[];
    categories: Category[];
}

export function RecentTransactions({ transactions, categories }: RecentTransactionsProps) {
    const recent = [...transactions].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5);

    return (
        <Card>
            <CardHeader className="flex flex-row items-center">
                <div className="grid gap-2">
                    <CardTitle>Recent Transactions</CardTitle>
                    <CardDescription>
                        Your last 5 transactions.
                    </CardDescription>
                </div>
                <Button asChild size="sm" variant="ghost" className="ml-auto gap-1">
                    <Link href="/dashboard/transactions">
                        View All
                        <ArrowRight className="h-4 w-4" />
                    </Link>
                </Button>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Description</TableHead>
                            <TableHead className="hidden sm:table-cell">Category</TableHead>
                            <TableHead className="hidden sm:table-cell">Date</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {recent.map(t => (
                            <TableRow key={t.id}>
                                <TableCell>
                                    <div className="font-medium">{t.description}</div>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">
                                    <Badge variant="outline" className="capitalize">{categories.find(c => c.id === t.categoryId)?.name || 'N/A'}</Badge>
                                </TableCell>
                                <TableCell className="hidden sm:table-cell">{new Date(t.date).toLocaleDateString()}</TableCell>
                                <TableCell className={cn(
                                    "text-right font-medium",
                                    t.type === 'income' ? 'text-emerald-500' : 'text-foreground'
                                )}>
                                    {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
    )
}
