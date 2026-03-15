'use client';

import { useAppContext } from '@/context/app-context';
import { OverviewCards } from '@/components/dashboard/overview-cards';
import { SpendingChart } from '@/components/dashboard/spending-chart';
import { CategoryPieChart } from '@/components/dashboard/category-pie-chart';
import { RecentTransactions } from '@/components/dashboard/recent-transactions';
import { BudgetProgress } from '@/components/dashboard/budget-progress';

export default function DashboardPage() {
  const { transactions, categories, budgets } = useAppContext();
  const totalIncome = transactions.filter(t => t.type === 'income').reduce((acc, t) => acc + t.amount, 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((acc, t) => acc + t.amount, 0);

  return (
    <div className="grid gap-8">
      <OverviewCards income={totalIncome} expenses={totalExpenses} />
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <SpendingChart transactions={transactions} />
        </div>
        <div className="lg:col-span-2">
          <CategoryPieChart transactions={transactions} categories={categories} />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <RecentTransactions transactions={transactions} categories={categories} />
        </div>
        <div className="lg:col-span-2">
          <BudgetProgress budgets={budgets} transactions={transactions} categories={categories} />
        </div>
      </div>
    </div>
  );
}
