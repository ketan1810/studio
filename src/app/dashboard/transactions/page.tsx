'use client';
import { useAppContext } from '@/context/app-context';
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog"
import { useToast } from '@/hooks/use-toast';
import type { Transaction } from '@/lib/types';

export default function TransactionsPage() {
    const { transactions, categories, addTransaction, deleteTransaction } = useAppContext();
    const { toast } = useToast();

    const handleAddTransactionWithToast = (data: Omit<Transaction, 'id'>) => {
        addTransaction(data);
        toast({
            title: "Transaction added",
            description: `${data.description} for $${data.amount} has been added.`,
        });
    };

    const handleDeleteTransactionWithToast = (id: string, description: string) => {
        deleteTransaction(id);
        toast({
            title: "Transaction deleted",
            description: `The transaction "${description}" has been deleted.`,
        });
    }

    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Transactions</h2>
                    <p className="text-muted-foreground">
                        Here&apos;s a list of all your transactions.
                    </p>
                </div>
                <AddTransactionDialog categories={categories} onAddTransaction={handleAddTransactionWithToast} />
            </div>
            <TransactionsTable transactions={transactions} categories={categories} onDeleteTransaction={handleDeleteTransactionWithToast} />
        </div>
    )
}
