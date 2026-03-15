import type { Transaction, Category, Budget } from './types';

export const categories: Category[] = [
  { id: 'groceries', name: 'Groceries' },
  { id: 'transport', name: 'Transport' },
  { id: 'entertainment', name: 'Entertainment' },
  { id: 'food', name: 'Food & Dining' },
  { id: 'utilities', name: 'Utilities' },
  { id: 'health', name: 'Health & Wellness' },
  { id: 'salary', name: 'Salary' },
  { id: 'shopping', name: 'Shopping' },
  { id: 'travel', name: 'Travel' },
  { id: 'other', name: 'Other' },
];

export const transactions: Transaction[] = [
  { id: '1', date: '2024-07-01', description: 'Monthly Salary', amount: 4500, categoryId: 'salary', type: 'income' },
  { id: '2', date: '2024-07-02', description: 'Grocery shopping at Whole Foods', amount: 125.60, categoryId: 'groceries', type: 'expense' },
  { id: '3', date: '2024-07-03', description: 'Monthly train pass', amount: 85, categoryId: 'transport', type: 'expense' },
  { id: '4', date: '2024-07-05', description: 'Dinner with friends at Italian restaurant', amount: 78.50, categoryId: 'food', type: 'expense' },
  { id: '5', date: '2024-07-07', description: 'Electricity Bill', amount: 95.20, categoryId: 'utilities', type: 'expense' },
  { id: '6', date: '2024-07-08', description: 'New running shoes from Nike', amount: 150, categoryId: 'shopping', type: 'expense' },
  { id: '7', date: '2024-07-10', description: 'Movie night: "Dune: Part Two"', amount: 32, categoryId: 'entertainment', type: 'expense' },
  { id: '8', date: '2024-07-12', description: 'Pharmacy - Cold medicine', amount: 18.75, categoryId: 'health', type: 'expense' },
  { id: '9', date: '2024-07-15', description: 'Weekend trip hotel booking', amount: 350, categoryId: 'travel', type: 'expense' },
  { id: '10', date: '2024-07-16', description: 'Weekly groceries', amount: 88.30, categoryId: 'groceries', type: 'expense' },
  { id: '11', date: '2024-07-18', description: 'Lunch at cafe', amount: 15, categoryId: 'food', type: 'expense' },
  { id: '12', date: '2024-07-20', description: 'Uber ride', amount: 22.50, categoryId: 'transport', type: 'expense' },
  { id: '13', date: '2024-07-22', description: 'Concert tickets', amount: 180, categoryId: 'entertainment', type: 'expense' },
  { id: '14', date: '2024-07-25', description: 'Internet Bill', amount: 60, categoryId: 'utilities', type: 'expense' },
  { id: '15', date: '2024-07-28', description: 'Gym membership', amount: 45, categoryId: 'health', type: 'expense' },
];

export const budgets: Budget[] = [
  { id: '1', categoryId: 'groceries', amount: 400 },
  { id: '2', categoryId: 'transport', amount: 150 },
  { id: '3', categoryId: 'entertainment', amount: 250 },
  { id: '4', categoryId: 'food', amount: 300 },
  { id: '5', categoryId: 'shopping', amount: 200 },
];
