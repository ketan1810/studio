import { transactions, categories } from "@/lib/data"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { AddTransactionDialog } from "@/components/transactions/add-transaction-dialog"

export default function TransactionsPage() {
    return (
        <div className="space-y-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Transactions</h2>
                    <p className="text-muted-foreground">
                        Here&apos;s a list of all your transactions.
                    </p>
                </div>
                <AddTransactionDialog categories={categories} />
            </div>
            <TransactionsTable transactions={transactions} categories={categories} />
        </div>
    )
}
