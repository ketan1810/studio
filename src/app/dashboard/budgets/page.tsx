'use client';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Button } from "@/components/ui/button";
import type { Budget, Transaction, Category } from "@/lib/types";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { useAppContext } from "@/context/app-context";

function BudgetCard({ budget, spent, progress, categoryName, remaining }: { budget: Budget, spent: number, progress: number, categoryName: string, remaining: number }) {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="capitalize">{categoryName}</CardTitle>
                <CardDescription>
                    {budget.remaining >= 0 
                        ? `$${remaining.toLocaleString('en-US', { minimumFractionDigits: 2 })} remaining` 
                        : `$${Math.abs(remaining).toLocaleString('en-US', { minimumFractionDigits: 2 })} over budget`}
                </CardDescription>
            </CardHeader>
            <CardContent>
                <div className="flex justify-between font-medium text-sm mb-2">
                    <span className={cn(remaining < 0 && "text-destructive")}>
                        ${spent.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                    <span>
                        ${budget.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                    </span>
                </div>
                <Progress value={progress} aria-label={`${categoryName} budget progress`} />
            </CardContent>
        </Card>
    );
}

export default function BudgetsPage() {
    const { budgets, transactions, categories } = useAppContext();
    const budgetDetails = budgets.map(budget => {
        const spent = transactions
            .filter(t => t.categoryId === budget.categoryId && t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);
        const progress = Math.min((spent / budget.amount) * 100, 100);
        const categoryName = categories.find(c => c.id === budget.categoryId)?.name || 'Unknown';
        const remaining = budget.amount - spent;
        return { budget, spent, progress, categoryName, remaining };
    });

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Budgets</h2>
                    <p className="text-muted-foreground">
                        Manage your monthly spending goals.
                    </p>
                </div>
                <Button>
                    <Plus className="-ml-1 mr-2 h-4 w-4" />
                    New Budget
                </Button>
            </div>
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {budgetDetails.map(details => (
                    <BudgetCard key={details.budget.id} {...details} />
                ))}
            </div>
        </div>
    );
}
