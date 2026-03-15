"use client";

import * as React from "react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { MoreHorizontal, ArrowUpDown } from "lucide-react";
import type { Transaction, Category } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

type SortOrder = 'asc' | 'desc';

export function TransactionsTable({ transactions, categories }: { transactions: Transaction[], categories: Category[] }) {
    const [filter, setFilter] = React.useState("");
    const [sortBy, setSortBy] = React.useState<keyof Transaction | null>(null);
    const [sortOrder, setSortOrder] = React.useState<SortOrder>('asc');

    const handleSort = (key: keyof Transaction) => {
        if (sortBy === key) {
            setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
        } else {
            setSortBy(key);
            setSortOrder('asc');
        }
    };

    const filteredAndSortedTransactions = React.useMemo(() => {
        let items = transactions.filter(t => t.description.toLowerCase().includes(filter.toLowerCase()));

        if (sortBy) {
            items.sort((a, b) => {
                const aValue = a[sortBy];
                const bValue = b[sortBy];

                if (aValue === null || aValue === undefined) return 1;
                if (bValue === null || bValue === undefined) return -1;
                
                let comparison = 0;
                if (typeof aValue === 'number' && typeof bValue === 'number') {
                    comparison = aValue - bValue;
                } else if (aValue instanceof Date && bValue instanceof Date) {
                    comparison = aValue.getTime() - bValue.getTime();
                } else {
                    comparison = String(aValue).localeCompare(String(bValue));
                }

                return sortOrder === 'asc' ? comparison : -comparison;
            });
        }
        return items;
    }, [transactions, filter, sortBy, sortOrder]);


    const SortableHeader = ({ tKey, label }: { tKey: keyof Transaction; label: string; }) => (
        <Button variant="ghost" onClick={() => handleSort(tKey)}>
            {label}
            <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
    );

    return (
        <div>
            <div className="flex items-center py-4">
                <Input
                    placeholder="Filter by description..."
                    value={filter}
                    onChange={(event) => setFilter(event.target.value)}
                    className="max-w-sm"
                />
            </div>
            <div className="rounded-md border bg-card">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead><SortableHeader tKey="description" label="Description" /></TableHead>
                            <TableHead><SortableHeader tKey="categoryId" label="Category" /></TableHead>
                            <TableHead><SortableHeader tKey="date" label="Date" /></TableHead>
                            <TableHead className="text-right"><SortableHeader tKey="amount" label="Amount" /></TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {filteredAndSortedTransactions.length > 0 ? (
                            filteredAndSortedTransactions.map(t => (
                                <TableRow key={t.id}>
                                    <TableCell className="font-medium">{t.description}</TableCell>
                                    <TableCell>
                                        <Badge variant="outline" className="capitalize">
                                            {categories.find(c => c.id === t.categoryId)?.name || 'N/A'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{new Date(t.date).toLocaleDateString()}</TableCell>
                                    <TableCell className={cn("text-right font-medium", t.type === 'income' ? 'text-emerald-500' : 'text-foreground')}>
                                        {t.type === 'income' ? '+' : '-'}${t.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                                    </TableCell>
                                    <TableCell>
                                        <DropdownMenu>
                                            <DropdownMenuTrigger asChild>
                                                <Button variant="ghost" className="h-8 w-8 p-0">
                                                    <span className="sr-only">Open menu</span>
                                                    <MoreHorizontal className="h-4 w-4" />
                                                </Button>
                                            </DropdownMenuTrigger>
                                            <DropdownMenuContent align="end">
                                                <DropdownMenuLabel>Actions</DropdownMenuLabel>
                                                <DropdownMenuItem>Edit</DropdownMenuItem>
                                                <DropdownMenuItem className="text-destructive focus:bg-destructive/10 focus:text-destructive">Delete</DropdownMenuItem>
                                            </DropdownMenuContent>
                                        </DropdownMenu>
                                    </TableCell>
                                </TableRow>
                            ))
                        ) : (
                            <TableRow>
                                <TableCell colSpan={5} className="h-24 text-center">
                                    No transactions found.
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>
        </div>
    )
}
