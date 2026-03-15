'use client';

import { createContext, useContext, useState, ReactNode } from 'react';
import { transactions as initialTransactions, categories as initialCategories, budgets as initialBudgets } from '@/lib/data';
import type { Transaction, Category, Budget } from '@/lib/types';

type AppContextType = {
    transactions: Transaction[];
    categories: Category[];
    budgets: Budget[];
    addTransaction: (transaction: Omit<Transaction, 'id'>) => void;
    deleteTransaction: (id: string) => void;
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
    const [transactions, setTransactions] = useState<Transaction[]>(initialTransactions);
    const [categories, setCategories] = useState<Category[]>(initialCategories);
    const [budgets, setBudgets] = useState<Budget[]>(initialBudgets);

    const addTransaction = (transaction: Omit<Transaction, 'id'>) => {
        const newTransaction = {
            ...transaction,
            id: new Date().getTime().toString(),
        };
        setTransactions(prev => [newTransaction, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    };

    const deleteTransaction = (id: string) => {
        setTransactions(prev => prev.filter(t => t.id !== id));
    };

    const value = {
        transactions,
        categories,
        budgets,
        addTransaction,
        deleteTransaction,
    };

    return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useAppContext() {
    const context = useContext(AppContext);
    if (context === undefined) {
        throw new Error('useAppContext must be used within an AppProvider');
    }
    return context;
}
