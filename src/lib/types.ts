export interface Transaction {
  id: string;
  date: string;
  description: string;
  amount: number;
  categoryId: string;
  type: 'income' | 'expense';
}

export interface Category {
  id: string;
  name: string;
}

export interface Budget {
  id: string;
  categoryId: string;
  amount: number;
}
