import { Card, CardHeader, CardTitle, CardContent, CardDescription } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { Budget, Transaction, Category } from "@/lib/types";
import { cn } from "@/lib/utils";

interface BudgetProgressProps {
    budgets: Budget[];
    transactions: Transaction[];
    categories: Category[];
}

export function BudgetProgress({ budgets, transactions, categories }: BudgetProgressProps) {
    const budgetData = budgets.map(budget => {
        const spent = transactions
            .filter(t => t.categoryId === budget.categoryId && t.type === 'expense')
            .reduce((acc, t) => acc + t.amount, 0);
        const progress = Math.min((spent / budget.amount) * 100, 100);
        const categoryName = categories.find(c => c.id === budget.categoryId)?.name || 'Unknown';
        const remaining = budget.amount - spent;

        return { ...budget, spent, progress, categoryName, remaining };
    });

    return (
        <Card>
            <CardHeader>
                <CardTitle>Budget Goals</CardTitle>
                <CardDescription>Your progress towards your monthly spending goals.</CardDescription>
            </CardHeader>
            <CardContent className="grid gap-6">
                {budgetData.map(budget => (
                    <div key={budget.id} className="grid gap-2">
                        <div className="flex justify-between font-medium text-sm">
                            <span className="capitalize">{budget.categoryName}</span>
                            <span className={cn(budget.remaining < 0 && "text-destructive")}>
                                ${budget.spent.toLocaleString('en-US', { minimumFractionDigits: 2 })} / ${budget.amount.toLocaleString('en-US', { minimumFractionDigits: 2 })}
                            </span>
                        </div>
                        <Progress value={budget.progress} aria-label={`${budget.categoryName} budget progress`} />
                         <p className="text-xs text-muted-foreground">
                            {budget.remaining >= 0 ? `$${budget.remaining.toLocaleString('en-US', { minimumFractionDigits: 2 })} remaining` : `$${Math.abs(budget.remaining).toLocaleString('en-US', { minimumFractionDigits: 2 })} over budget`}
                        </p>
                    </div>
                ))}
            </CardContent>
        </Card>
    );
}
